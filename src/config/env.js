// STEP 1 of startup: read settings from the .env file and check they exist.
// Every other file imports `env` from here instead of touching process.env directly.
import 'dotenv/config'

for (const key of ['MONGODB_URI', 'JWT_SECRET']) {
  if (!process.env[key]) {
    console.error(`Missing ${key}. Copy .env.example to .env and fill it in.`)
    process.exit(1)
  }
}
if (process.env.JWT_SECRET.length < 16) {
  console.error('JWT_SECRET is too short. Use a long random string (see .env.example).')
  process.exit(1)
}

export const env = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongoUri: process.env.MONGODB_URI,
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173',
  jwtSecret: process.env.JWT_SECRET,
  cloudinary: { // photo storage (optional: uploads are disabled until all three are set)
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  sessionDays: 60,     // a login lasts this long...
  renewAfterDays: 7,   // ...and is renewed whenever the user is active after this many days
}
