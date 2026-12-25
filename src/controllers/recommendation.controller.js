// CONTROLLER for recommendations.
import asyncHandler from '../utils/asyncHandler.js'
import { sendSuccess } from '../utils/response.js'
import * as recommendationService from '../services/recommendation.service.js'

// POST /api/recommendations
export const recommend = asyncHandler(async (req, res) => {
  const { results, usedDistance } = await recommendationService.recommend(req.valid.body)
  sendSuccess(res, results, { count: results.length, usedDistance })
})
