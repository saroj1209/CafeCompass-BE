// Every successful response has the same shape:
//   { "success": true, "data": ..., "meta": { ... } }
// Controllers call this instead of writing res.json(...) themselves.
export function sendSuccess(res, data, meta, status = 200) {
  const body = { success: true, data }
  if (meta) body.meta = meta
  res.status(status).json(body)
}
