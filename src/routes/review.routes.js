// ROUTES for reviews. Mounted by cafe.routes.js at /api/cafes/:id/reviews
// (mergeParams lets this file see the :id from the parent route).
import { Router } from 'express'
import requireAuth from '../middleware/auth.js'
import validate from '../middleware/validate.js'
import { cafeIdParams, reviewParams, listQuery, createBody, updateBody } from '../validators/review.validator.js'
import * as reviewController from '../controllers/review.controller.js'

const router = Router({ mergeParams: true })
router.get('/', validate({ params: cafeIdParams, query: listQuery }), reviewController.list)                          // anyone can read
router.post('/', requireAuth, validate({ params: cafeIdParams, body: createBody }), reviewController.create)          // log in to write
router.patch('/:reviewId', requireAuth, validate({ params: reviewParams, body: updateBody }), reviewController.update) // own review only
router.delete('/:reviewId', requireAuth, validate({ params: reviewParams }), reviewController.remove)                 // own review only

export default router
