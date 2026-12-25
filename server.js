// The ENTRY POINT. Run with `npm run dev` (nodemon) or `nodemon server.js`.
// Order: load settings (env.js) -> connect to MongoDB -> start listening.
import app from './src/app.js'
import { env } from './src/config/env.js'
import { connectDB } from './src/config/db.js'

async function start() {
  try {
    await connectDB()
    app.listen(env.port, () => console.log(`API running on http://localhost:${env.port}/api`))
  } catch (err) {
    console.error('Could not start the server:', err.message)
    process.exit(1)
  }
}

start()
