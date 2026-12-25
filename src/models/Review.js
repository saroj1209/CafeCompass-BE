// MODEL: one customer review (collection "reviews"). A user can review a café once.
import mongoose from 'mongoose'

const reviewSchema = new mongoose.Schema({
  cafe: { type: mongoose.Schema.Types.ObjectId, ref: 'Cafe', required: true, index: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  text: { type: String, required: true, trim: true, minlength: 10, maxlength: 1000 },
}, { timestamps: true }) // adds createdAt and updatedAt

reviewSchema.index({ cafe: 1, user: 1 }, { unique: true }) // the database itself blocks a second review

export default mongoose.model('Review', reviewSchema)
