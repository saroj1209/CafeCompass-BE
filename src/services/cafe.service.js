// SERVICE: the real work for cafés. It knows about the database but nothing about req/res.
import Cafe from '../models/Cafe.js'
import ApiError from '../utils/ApiError.js'

// Heavy details are left out of lists so the feed stays fast.
export const LIST_EXCLUDE = '-images -address -hoursTable -phone -instagram -menuSections -menuImages -reviewList -insights -noise -studyVerified'

const SORTS = {
  recommended: { rating: -1, reviews: -1 },
  rating: { rating: -1 },
  reviews: { reviews: -1 },
  newest: { addedAt: -1 },
  price: { price: 1, rating: -1 },
}
const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

export async function listCafes(f) {
  const query = {}                                    // build the MongoDB filter one rule at a time
  if (f.city) query.city = f.city
  if (f.vibe) query.vibes = f.vibe                    // the vibes array contains this vibe
  if (f.minRating) query.rating = { $gte: f.minRating }
  if (f.price) query.price = { $in: f.price }
  if (f.trending) query.trending = true
  if (f.isNew) query.newlyOpened = true
  if (f.menu) query.menu = true
  if (f.q) {
    const text = new RegExp(escapeRegex(f.q), 'i')    // partial, case-insensitive match
    query.$or = [{ name: text }, { area: text }, { city: text }, { desc: text }, { vibes: text }]
  }

  const [items, total] = await Promise.all([
    Cafe.find(query).select(LIST_EXCLUDE).sort(SORTS[f.sort]).skip((f.page - 1) * f.limit).limit(f.limit),
    Cafe.countDocuments(query),
  ])
  return { items, total }
}

export async function getCafeById(id) {
  const cafe = await Cafe.findById(id)
  if (!cafe) throw new ApiError(404, 'Café not found')
  return cafe
}
