// Put this in front of any route that needs a logged-in user:
//   router.get('/me', requireAuth, controller)
// On success the user is available as req.user. Otherwise the request stops with 401.
import asyncHandler from '../utils/asyncHandler.js'
import ApiError from '../utils/ApiError.js'
import { COOKIE_NAME } from '../utils/authCookie.js'
import { setAuthCookie } from '../utils/authCookie.js'
import { env } from '../config/env.js'
import * as authService from '../services/auth.service.js'

export default asyncHandler(async (req, res, next) => {
  const token = req.cookies?.[COOKIE_NAME]
  if (!token) throw new ApiError(401, 'Please log in')

  let payload
  try { payload = authService.verifyToken(token) }
  catch { throw new ApiError(401, 'Your session has expired. Please log in again') }

  const user = await authService.getUserById(payload.sub)
  if (!user) throw new ApiError(401, 'This account no longer exists')
  req.user = user

  // Sliding session: active users get a fresh cookie, so they are not asked to log in again.
  const ageDays = (Date.now() / 1000 - payload.iat) / 86400
  if (ageDays > env.renewAfterDays) setAuthCookie(res, authService.signToken(user))
  next()
})
