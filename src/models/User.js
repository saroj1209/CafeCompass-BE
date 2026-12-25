// MODEL: one account (collection "users"), including saved cafés and recently viewed.
import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true, select: false }, // never returned by queries unless asked for
  city: { type: String, default: 'All areas' },
  saved: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Cafe' }],  // bookmarked cafés (ids)
  recent: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Cafe' }], // recently viewed, newest first, max 8
}, {
  timestamps: true, // adds createdAt and updatedAt automatically
  toJSON: {
    // What a user looks like when sent to the browser: never include the password hash.
    transform(doc, ret) {
      ret.id = ret._id.toString()
      delete ret._id
      delete ret.__v
      delete ret.passwordHash
      return ret
    },
  },
})

export default mongoose.model('User', userSchema)
