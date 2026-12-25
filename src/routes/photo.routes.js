// ROUTES for the user's photos. Mounted by user.routes.js at /api/me/photos (login is already required there).
import { Router } from 'express'
import validate from '../middleware/validate.js'
import { addBody, photoParams } from '../validators/photo.validator.js'
import * as photoController from '../controllers/photo.controller.js'

const router = Router()
router.get('/', photoController.list)                                                    // GET    /api/me/photos
router.post('/', validate({ body: addBody }), photoController.add)                       // POST   /api/me/photos
router.delete('/:photoId', validate({ params: photoParams }), photoController.remove)    // DELETE /api/me/photos/:photoId

export default router
