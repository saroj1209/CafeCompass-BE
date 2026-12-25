// The LAST stop for every error in the app. Whatever goes wrong, the response looks like:
//   { "success": false, "error": { "code": "NOT_FOUND", "message": "Café not found" } }
import ApiError from '../utils/ApiError.js'

// Express only treats a function as an error handler if it has exactly 4 parameters.
// eslint-disable-next-line no-unused-vars
export default function errorHandler(err, req, res, next) {
  let { status = 500, code, message } = err

  if (err.type === 'entity.parse.failed') { status = 400; code = 'BAD_REQUEST'; message = 'Request body is not valid JSON' }
  else if (err.code === 11000) { status = 409; code = 'CONFLICT'; message = 'That value is already in use' }
  else if (err.name === 'CastError') { status = 400; code = 'BAD_REQUEST'; message = 'Invalid id format' }
  else if (!(err instanceof ApiError) && status >= 500) {
    console.error(err) // unexpected bug: log the details, but do not leak them to the client
    message = 'Something went wrong on the server'
  }

  res.status(status).json({ success: false, error: { code: code ?? 'SERVER_ERROR', message } })
}
