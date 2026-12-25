// SERVICE: the user's uploaded photos. Stores a record after a browser upload and checks it is genuine.
import cloudinary from '../config/cloudinary.js'
import UserPhoto from '../models/UserPhoto.js'
import ApiError from '../utils/ApiError.js'
import { assertCloudinaryConfigured, folderFor } from './upload.service.js'

export const MAX_PHOTOS = 12

// What the browser sees. We build the image links ourselves, so the client can never save an arbitrary URL.
function publicPhoto(p) {
  const base = { version: p.version, secure: true, fetch_format: 'auto', quality: 'auto' }
  return {
    id: String(p._id),
    url: cloudinary.url(p.publicId, base),
    thumbUrl: cloudinary.url(p.publicId, { ...base, transformation: [{ width: 400, height: 400, crop: 'fill' }] }),
    width: p.width, height: p.height, createdAt: p.createdAt,
  }
}

export async function listPhotos(userId) {
  assertCloudinaryConfigured()
  return (await UserPhoto.find({ user: userId }).sort({ createdAt: -1 })).map(publicPhoto)
}

export async function addPhoto(userId, { publicId, version, format, signature, width, height }) {
  assertCloudinaryConfigured()
  // 1) it must be inside this user's own folder
  if (!publicId.startsWith(`${folderFor(userId)}/`)) throw new ApiError(400, 'That photo does not belong to your account')
  // 2) Cloudinary signs its upload reply, so we can prove the upload really happened
  if (!cloudinary.utils.verify_api_response_signature(publicId, version, signature)) throw new ApiError(400, 'The upload could not be verified')
  // 3) a limit per user
  if ((await UserPhoto.countDocuments({ user: userId })) >= MAX_PHOTOS) throw new ApiError(409, `You can keep up to ${MAX_PHOTOS} photos`)
  const photo = await UserPhoto.create({ user: userId, publicId, version, format, width, height }) // a repeat gives 409
  return publicPhoto(photo)
}

export async function removePhoto(userId, photoId) {
  assertCloudinaryConfigured()
  const photo = await UserPhoto.findOne({ _id: photoId, user: userId }) // only your own photos
  if (!photo) throw new ApiError(404, 'Photo not found')
  try { await cloudinary.uploader.destroy(photo.publicId) } // delete the image file too
  catch (err) { console.error('Cloudinary delete failed:', err.message) } // do not block the user if it fails
  await photo.deleteOne()
}
