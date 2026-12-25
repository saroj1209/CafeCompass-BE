// Runs a validator before the controller.
//   router.get('/', validate({ query: listQuery }), controller)
// Clean, converted values are placed on req.valid (e.g. req.valid.query.minRating is a number).
import ApiError from '../utils/ApiError.js'

export default (schemas) => (req, res, next) => {
  req.valid = {}
  for (const part of ['params', 'query', 'body']) {
    if (!schemas[part]) continue
    const result = schemas[part].safeParse(req[part])
    if (!result.success) {
      const message = result.error.issues.map((i) => `${i.path.join('.') || part}: ${i.message}`).join('; ')
      return next(new ApiError(400, message))
    }
    req.valid[part] = result.data
  }
  next()
}
