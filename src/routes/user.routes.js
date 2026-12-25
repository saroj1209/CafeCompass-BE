// ROUTES for the logged-in user, all under /api/me. Every route needs a login.
import { Router } from 'express'
import requireAuth from '../middleware/auth.js'
import validate from '../middleware/validate.js'
import { cafeParams, mergeBody, profileBody } from '../validators/user.validator.js'
import * as userController from '../controllers/user.controller.js'
import photoRoutes from './photo.routes.js'

const router = Router()
router.use(requireAuth) // everything below needs a logged-in user

router.patch('/', validate({ body: profileBody }), userController.updateProfile)            // PATCH  /api/me

router.get('/saved', userController.listSaved)                                              // GET    /api/me/saved
router.delete('/saved', userController.clearSaved)                                          // DELETE /api/me/saved
router.post('/saved/merge', validate({ body: mergeBody }), userController.mergeSaved)       // POST   /api/me/saved/merge
router.put('/saved/:cafeId', validate({ params: cafeParams }), userController.saveCafe)     // PUT    /api/me/saved/:cafeId
router.delete('/saved/:cafeId', validate({ params: cafeParams }), userController.unsaveCafe) // DELETE /api/me/saved/:cafeId

router.get('/recent', userController.listRecent)                                            // GET    /api/me/recent
router.delete('/recent', userController.clearRecent)                                        // DELETE /api/me/recent
router.put('/recent/:cafeId', validate({ params: cafeParams }), userController.markViewed)  // PUT    /api/me/recent/:cafeId

router.use('/photos', photoRoutes) // /api/me/photos

export default router
