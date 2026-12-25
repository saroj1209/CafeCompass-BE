// SERVICE: review rules, and keeping each café's rating in step with its real reviews.
import mongoose from 'mongoose'
import Review from '../models/Review.js'
import Cafe from '../models/Cafe.js'
import ApiError from '../utils/ApiError.js'

const SORTS = { newest: { createdAt: -1 }, highest: { rating: -1, createdAt: -1 }, lowest: { rating: 1, createdAt: -1 } }

// What the browser sees. The author's email is never included, only their id and name.
const publicReview = (r, author = r.user) => ({
  id: String(r._id ?? r.id),
  rating: r.rating,
  text: r.text,
  createdAt: r.createdAt,
  updatedAt: r.updatedAt,
  author: { id: String(author?._id ?? author?.id ?? ''), name: author?.name ?? 'Former user' },
})

async function assertCafeExists(cafeId) {
  if (!(await Cafe.exists({ _id: cafeId }))) throw new ApiError(404, 'Café not found')
}

// Finds a review in this café and makes sure it belongs to the person asking.
async function findOwned(cafeId, reviewId, user) {
  const review = await Review.findOne({ _id: reviewId, cafe: cafeId })
  if (!review) throw new ApiError(404, 'Review not found')
  if (String(review.user) !== String(user.id)) throw new ApiError(403, 'You can only change your own review')
  return review
}

// Recalculates the café's average and count from its real reviews.
// With no real reviews left, it goes back to the sample starting numbers.
async function refreshCafeRating(cafeId) {
  const [agg] = await Review.aggregate([
    { $match: { cafe: new mongoose.Types.ObjectId(cafeId) } },
    { $group: { _id: null, avg: { $avg: '$rating' }, count: { $sum: 1 } } },
  ])
  const cafe = await Cafe.findById(cafeId).select('sampleRating sampleReviews')
  const update = agg
    ? { rating: Math.round(agg.avg * 10) / 10, reviews: agg.count, realReviews: agg.count }
    : { rating: cafe?.sampleRating ?? 0, reviews: cafe?.sampleReviews ?? 0, realReviews: 0 }
  await Cafe.updateOne({ _id: cafeId }, { $set: update })
}

export async function listReviews(cafeId, { sort, page, limit }) {
  await assertCafeExists(cafeId)
  const [docs, total] = await Promise.all([
    Review.find({ cafe: cafeId }).populate('user', 'name').sort(SORTS[sort]).skip((page - 1) * limit).limit(limit),
    Review.countDocuments({ cafe: cafeId }),
  ])
  return { items: docs.map((r) => publicReview(r)), total }
}

export async function createReview(cafeId, user, { rating, text }) {
  await assertCafeExists(cafeId)
  let review
  try { review = await Review.create({ cafe: cafeId, user: user.id, rating, text }) }
  catch (err) {
    if (err.code === 11000) throw new ApiError(409, 'You have already reviewed this café. Edit your review instead.')
    throw err
  }
  await refreshCafeRating(cafeId)
  return publicReview(review, user)
}

export async function updateReview(cafeId, reviewId, user, changes) {
  const review = await findOwned(cafeId, reviewId, user)
  Object.assign(review, changes)
  await review.save()
  await refreshCafeRating(cafeId)
  return publicReview(review, user)
}

export async function deleteReview(cafeId, reviewId, user) {
  const review = await findOwned(cafeId, reviewId, user)
  await review.deleteOne()
  await refreshCafeRating(cafeId)
}
