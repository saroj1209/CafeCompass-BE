// SERVICE: gives the browser a short-lived, signed permission slip to upload ONE photo straight to Cloudinary.
// The photo never passes through our server, and the API secret never leaves it.
import cloudinary, { isCloudinaryConfigured } from '../config/cloudinary.js'
import { env } from '../config/env.js'
import ApiError from '../utils/ApiError.js'

export const ALLOWED_FORMATS = 'jpg,jpeg,png,webp'
export const folderFor = (userId) => `cafecompass/users/${userId}` // every user uploads into their own folder

export function assertCloudinaryConfigured() {
  if (!isCloudinaryConfigured) throw new ApiError(503, 'Photo uploads are not set up yet (Cloudinary keys are missing)')
}

export function createUploadSignature(user) {
  assertCloudinaryConfigured()
  const params = { folder: folderFor(user.id), timestamp: Math.round(Date.now() / 1000), allowed_formats: ALLOWED_FORMATS }
  return {
    cloudName: env.cloudinary.cloudName,
    apiKey: env.cloudinary.apiKey,
    uploadUrl: `https://api.cloudinary.com/v1_1/${env.cloudinary.cloudName}/image/upload`,
    ...params,
    signature: cloudinary.utils.api_sign_request(params, env.cloudinary.apiSecret), // proves the slip came from us
  }
}
