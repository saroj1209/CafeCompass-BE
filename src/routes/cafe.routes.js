// ROUTES: URL + method -> (validator) -> controller function. No logic here.
import { Router } from 'express'
import validate from '../middleware/validate.js'
import { listQuery, idParams } from '../validators/cafe.validator.js'
import * as cafeController from '../controllers/cafe.controller.js'
import reviewRoutes from './review.routes.js'

const router = Router()
router.get('/', validate({ query: listQuery }), cafeController.list)       // GET /api/cafes
router.get('/:id', validate({ params: idParams }), cafeController.getOne)  // GET /api/cafes/:id

router.use('/:id/reviews', reviewRoutes) // /api/cafes/:id/reviews

export default router
