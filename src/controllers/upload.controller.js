// CONTROLLER: hands out the signed upload permission.
import { sendSuccess } from '../utils/response.js'
import * as uploadService from '../services/upload.service.js'

// POST /api/uploads/sign  (login required)
export const sign = (req, res) => sendSuccess(res, uploadService.createUploadSignature(req.user))
