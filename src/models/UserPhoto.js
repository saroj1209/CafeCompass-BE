// MODEL: a photo a user uploaded (collection "userphotos"). The image itself lives on Cloudinary;
// here we keep only the pieces needed to find it again.
import mongoose from 'mongoose'

const userPhotoSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  publicId: { type: String, required: true, unique: true }, // Cloudinary's name for the image
  version: { type: Number, required: true },
  format: { type: String, required: true },
  width: Number,
  height: Number,
}, { timestamps: true })

export default mongoose.model('UserPhoto', userPhotoSchema)
