// CONTROLLER for reviews.
import asyncHandler from '../utils/asyncHandler.js'
import { sendSuccess } from '../utils/response.js'
import * as reviewService from '../services/review.service.js'

// GET /api/cafes/:id/reviews
export const list = asyncHandler(async (req, res) => {
  const query = req.valid.query
  const { items, total } = await reviewService.listReviews(req.valid.params.id, query)
  sendSuccess(res, items, { total, page: query.page, limit: query.limit, pages: Math.ceil(total / query.limit) })
})

// POST /api/cafes/:id/reviews
export const create = asyncHandler(async (req, res) =>
  sendSuccess(res, await reviewService.createReview(req.valid.params.id, req.user, req.valid.body), undefined, 201))

// PATCH /api/cafes/:id/reviews/:reviewId
export const update = asyncHandler(async (req, res) => {
  const { id, reviewId } = req.valid.params
  sendSuccess(res, await reviewService.updateReview(id, reviewId, req.user, req.valid.body))
})

// DELETE /api/cafes/:id/reviews/:reviewId
export const remove = asyncHandler(async (req, res) => {
  const { id, reviewId } = req.valid.params
  await reviewService.deleteReview(id, reviewId, req.user)
  sendSuccess(res, { deleted: true })
})
