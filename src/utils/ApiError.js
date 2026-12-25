// One way to say "this request failed on purpose".
// Anywhere in the code you can write:  throw new ApiError(404, 'Café not found')
// and errorHandler.js will turn it into a clean JSON response.
const CODES = { 400: 'BAD_REQUEST', 401: 'UNAUTHORIZED', 403: 'FORBIDDEN', 404: 'NOT_FOUND', 409: 'CONFLICT', 503: 'SERVICE_UNAVAILABLE' }

export default class ApiError extends Error {
  constructor(status, message, code) {
    super(message)
    this.status = status
    this.code = code ?? CODES[status] ?? 'SERVER_ERROR'
  }
}
