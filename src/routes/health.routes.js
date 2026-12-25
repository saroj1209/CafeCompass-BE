// ROUTES: only a map of "URL + method -> controller function". No logic here.
import { Router } from 'express'
import * as healthController from '../controllers/health.controller.js'

const router = Router()
router.get('/', healthController.check) // GET /api/health

export default router
