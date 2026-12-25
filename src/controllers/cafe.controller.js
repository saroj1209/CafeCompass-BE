// CONTROLLER: takes the clean request values, asks the service, sends the response.
import asyncHandler from '../utils/asyncHandler.js'
import { sendSuccess } from '../utils/response.js'
import * as cafeService from '../services/cafe.service.js'

// GET /api/cafes
export const list = asyncHandler(async (req, res) => {
  const filters = req.valid.query
  const { items, total } = await cafeService.listCafes(filters)
  sendSuccess(res, items, { total, page: filters.page, limit: filters.limit, pages: Math.ceil(total / filters.limit) })
})

// GET /api/cafes/:id
export const getOne = asyncHandler(async (req, res) => {
  sendSuccess(res, await cafeService.getCafeById(req.valid.params.id))
})
