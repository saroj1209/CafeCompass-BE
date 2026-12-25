// CONTROLLER: reads the request, asks for data, sends the response. Nothing else.
// This one is tiny because a health check needs no service or model.
import { sendSuccess } from '../utils/response.js'
import { dbStatus } from '../config/db.js'

export function check(req, res) {
  sendSuccess(res, { status: 'ok', database: dbStatus(), uptimeSeconds: Math.round(process.uptime()) })
}
