// CONTROLLER: register, log in, log out, "who am I".
import asyncHandler from '../utils/asyncHandler.js'
import { sendSuccess } from '../utils/response.js'
import { setAuthCookie, clearAuthCookie } from '../utils/authCookie.js'
import * as authService from '../services/auth.service.js'

// POST /api/auth/register
export const register = asyncHandler(async (req, res) => {
  const user = await authService.register(req.valid.body)
  setAuthCookie(res, authService.signToken(user)) // registering also logs you in
  sendSuccess(res, user, undefined, 201)
})

// POST /api/auth/login
export const login = asyncHandler(async (req, res) => {
  const user = await authService.login(req.valid.body)
  setAuthCookie(res, authService.signToken(user))
  sendSuccess(res, user)
})

// POST /api/auth/logout
export const logout = (req, res) => {
  clearAuthCookie(res)
  sendSuccess(res, { loggedOut: true })
}

// GET /api/auth/me  (requireAuth already loaded req.user)
export const me = (req, res) => sendSuccess(res, req.user)
