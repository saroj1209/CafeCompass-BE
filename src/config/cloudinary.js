// Connects the Cloudinary SDK (our image storage). The API secret stays on the server and is never sent to the browser.
import { v2 as cloudinary } from 'cloudinary'
import { env } from './env.js'

const { cloudName, apiKey, apiSecret } = env.cloudinary
export const isCloudinaryConfigured = Boolean(cloudName && apiKey && apiSecret)

if (isCloudinaryConfigured) cloudinary.config({ cloud_name: cloudName, api_key: apiKey, api_secret: apiSecret, secure: true })

export default cloudinary
