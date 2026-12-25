// The login token travels in an httpOnly cookie, so JavaScript in the browser can never read it.
import { env } from '../config/env.js'

export const COOKIE_NAME = 'token'

const options = () => ({
  httpOnly: true,                              // not readable by page scripts (protects against XSS)
  sameSite: 'lax',                             // not sent on cross-site requests (protects against CSRF)
  secure: env.nodeEnv === 'production',        // HTTPS only when deployed
})

export const setAuthCookie = (res, token) =>
  res.cookie(COOKIE_NAME, token, { ...options(), maxAge: env.sessionDays * 24 * 60 * 60 * 1000 })

export const clearAuthCookie = (res) => res.clearCookie(COOKIE_NAME, options())
