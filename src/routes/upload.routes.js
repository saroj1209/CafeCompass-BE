// ROUTES for upload permissions.
import { Router } from 'express'
import requireAuth from '../middleware/auth.js'
import * as uploadController from '../controllers/upload.controller.js'

const router = Router()
router.post('/sign', requireAuth, uploadController.sign) // POST /api/uploads/sign

export default router
