// Wrap async controllers with this so any error they throw reaches errorHandler.js
// without needing try/catch in every controller.
//   router.get('/', asyncHandler(async (req, res) => { ... }))
export default (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)
