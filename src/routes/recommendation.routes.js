// ROUTES for recommendations. Public: guests can use mood discovery too.
import { Router } from 'express'
import validate from '../middleware/validate.js'
import { recommendBody } from '../validators/recommendation.validator.js'
import * as recommendationController from '../controllers/recommendation.controller.js'

const router = Router()
router.post('/', validate({ body: recommendBody }), recommendationController.recommend) // POST /api/recommendations

export default router
