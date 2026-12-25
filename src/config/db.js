// STEP 2 of startup: connect to MongoDB.
import mongoose from 'mongoose'
import { env } from './env.js'

export async function connectDB() {
  await mongoose.connect(env.mongoUri)
  console.log(`MongoDB connected: ${mongoose.connection.name}`)
}

// Used by the health check to report whether the database is reachable.
export const dbStatus = () =>
  ['disconnected', 'connected', 'connecting', 'disconnecting'][mongoose.connection.readyState] ?? 'unknown'
