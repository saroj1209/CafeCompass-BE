// Builds the Express app. Order matters: a request passes through these lines top to bottom.
// It does NOT start listening (that is server.js), which keeps the app easy to test.
import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import { env } from './config/env.js'
import routes from './routes/index.js'
import notFound from './middleware/notFound.js'
import errorHandler from './middleware/errorHandler.js'

const app = express()

app.use(cors({ origin: env.clientOrigin, credentials: true })) // let the React app call this API
app.use(express.json())                                        // read JSON request bodies
app.use(cookieParser())                                        // read the login cookie
app.use('/api', routes)                                        // every real endpoint lives under /api
app.use(notFound)                                              // nothing matched: 404
app.use(errorHandler)                                          // any error above ends up here

export default app
