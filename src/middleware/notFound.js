// Runs when no route matched the URL. It just raises a 404 for errorHandler.js to format.
import ApiError from '../utils/ApiError.js'

export default function notFound(req, res, next) {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`))
}
