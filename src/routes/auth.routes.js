// ROUTES for accounts.
import { Router } from 'express'
import validate from '../middleware/validate.js'
import requireAuth from '../middleware/auth.js'
import { registerBody, loginBody } from '../validators/auth.validator.js'
import * as authController from '../controllers/auth.controller.js'

const router = Router()
router.post('/register', validate({ body: registerBody }), authController.register) // POST /api/auth/register
router.post('/login', validate({ body: loginBody }), authController.login)          // POST /api/auth/login
router.post('/logout', authController.logout)                                       // POST /api/auth/logout
router.get('/me', requireAuth, authController.me)                                   // GET  /api/auth/me

export default router
