// The table of contents for the whole API. Every feature's routes are mounted here.
import { Router } from 'express'
import healthRoutes from './health.routes.js'
import cafeRoutes from './cafe.routes.js'
import authRoutes from './auth.routes.js'
import userRoutes from './user.routes.js'
import recommendationRoutes from './recommendation.routes.js'
import uploadRoutes from './upload.routes.js'

const router = Router()

router.use('/health', healthRoutes)
router.use('/cafes', cafeRoutes)
router.use('/auth', authRoutes)
router.use('/me', userRoutes)
router.use('/recommendations', recommendationRoutes)
router.use('/uploads', uploadRoutes)
// Added in the next steps:

export default router
