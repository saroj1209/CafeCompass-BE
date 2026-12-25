// CONTROLLER for "my photos".
import asyncHandler from '../utils/asyncHandler.js'
import { sendSuccess } from '../utils/response.js'
import * as photoService from '../services/photo.service.js'

export const list = asyncHandler(async (req, res) => sendSuccess(res, await photoService.listPhotos(req.user.id)))
export const add = asyncHandler(async (req, res) => sendSuccess(res, await photoService.addPhoto(req.user.id, req.valid.body), undefined, 201))
export const remove = asyncHandler(async (req, res) => {
  await photoService.removePhoto(req.user.id, req.valid.params.photoId)
  sendSuccess(res, { deleted: true })
})
