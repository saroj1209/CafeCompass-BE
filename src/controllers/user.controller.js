// CONTROLLER for "my account". requireAuth (in the routes file) has already put the user on req.user.
import asyncHandler from '../utils/asyncHandler.js'
import { sendSuccess } from '../utils/response.js'
import * as userService from '../services/user.service.js'

const uid = (req) => req.user.id

// ---- saved ----
export const listSaved = asyncHandler(async (req, res) => sendSuccess(res, await userService.listSaved(req.user)))
export const saveCafe = asyncHandler(async (req, res) => sendSuccess(res, { saved: await userService.saveCafe(uid(req), req.valid.params.cafeId) }))
export const unsaveCafe = asyncHandler(async (req, res) => sendSuccess(res, { saved: await userService.unsaveCafe(uid(req), req.valid.params.cafeId) }))
export const clearSaved = asyncHandler(async (req, res) => sendSuccess(res, { saved: await userService.clearSaved(uid(req)) }))
export const mergeSaved = asyncHandler(async (req, res) => sendSuccess(res, { saved: await userService.mergeSaved(uid(req), req.valid.body.ids) }))

// ---- recently viewed ----
export const listRecent = asyncHandler(async (req, res) => sendSuccess(res, await userService.listRecent(req.user)))
export const markViewed = asyncHandler(async (req, res) => sendSuccess(res, { recent: await userService.markViewed(uid(req), req.valid.params.cafeId) }))
export const clearRecent = asyncHandler(async (req, res) => sendSuccess(res, { recent: await userService.clearRecent(uid(req)) }))

// ---- profile ----
export const updateProfile = asyncHandler(async (req, res) => sendSuccess(res, await userService.updateProfile(uid(req), req.valid.body)))
