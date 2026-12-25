// MODEL: describes what one café looks like in MongoDB (collection "cafes").
// Field names match what the React app already uses, so the frontend barely changes.
import mongoose from 'mongoose'

export const CITIES = ['Kalyan', 'Thane', 'Mumbai']
export const VIBES = ['aesthetic', 'cozy', 'nature', 'study', 'korean', 'vintage', 'rooftop', 'romantic', 'minimalist', 'pet']

const menuItem = new mongoose.Schema({ name: String, price: Number }, { _id: false, id: false })
const menuSection = new mongoose.Schema({ category: String, items: [menuItem] }, { _id: false, id: false })
const review = new mongoose.Schema({ id: Number, name: String, text: String, rating: Number }, { _id: false, id: false })

const cafeSchema = new mongoose.Schema({
  // ---- shown on cards and in lists ----
  name: { type: String, required: true, trim: true },
  area: { type: String, required: true },
  city: { type: String, required: true, enum: CITIES, index: true },
  vibes: [{ type: String, enum: VIBES }],
  rating: { type: Number, min: 0, max: 5, default: 0 },
  reviews: { type: Number, default: 0 },            // how many reviews (a count)
  // rating and reviews are recalculated from real Review documents whenever one is added, edited or removed.
  // sampleRating and sampleReviews are the starting numbers used while a café has no real reviews.
  sampleRating: { type: Number, default: 0 },
  sampleReviews: { type: Number, default: 0 },
  realReviews: { type: Number, default: 0 },        // how many of the reviews are real (0 = the numbers are samples)
  price: { type: Number, min: 1, max: 3, default: 2 }, // 1 = cheap ... 3 = expensive
  img: String,                                       // cover photo URL
  desc: String,
  h: { type: Number, default: 260 },                 // card height used by the masonry grid
  trending: { type: Boolean, default: false },
  newlyOpened: { type: Boolean, default: false },    // sent to the frontend as "isNew"
  gem: { type: Boolean, default: false },            // "hidden gem"
  lat: Number,
  lng: Number,
  menu: { type: Boolean, default: false },           // does the café have a menu listed?
  hours: String,
  source: String,                                    // where this data came from
  updated: String,                                   // when it was last updated
  addedAt: { type: Date, default: Date.now },

  // ---- only sent by GET /api/cafes/:id (the details page) ----
  images: [String],
  address: String,
  hoursTable: { type: [[String]], default: [] },     // [["Monday to Friday", "8:00 am to 10:30 pm"], ...]
  phone: String,
  instagram: String,
  menuSections: [menuSection],
  menuImages: [String],
  reviewList: [review],
  insights: { themes: [String], watchouts: [String] },
  noise: { type: String, default: null },            // null = not verified
  studyVerified: { type: String, default: null },    // null = not verified
}, {
  toJSON: {
    // How a café looks when it is sent to the browser.
    transform(doc, ret) {
      ret.id = ret._id.toString()
      ret.isNew = ret.newlyOpened
      delete ret._id
      delete ret.__v
      delete ret.newlyOpened
      return ret
    },
  },
})

cafeSchema.index({ rating: -1, reviews: -1 })

export default mongoose.model('Cafe', cafeSchema)
