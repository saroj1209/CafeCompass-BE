// Loads the sample cafés into MongoDB.   Run:  npm run seed
// Safe to run again: cafés are matched by name + city and updated in place, so their ids (and the
// saved lists and reviews that point at them) stay valid. Real review numbers are not overwritten.
import mongoose from 'mongoose'
import '../config/env.js'
import { connectDB } from '../config/db.js'
import Cafe from '../models/Cafe.js'
import { cafes } from './data/cafes.js'
import { buildDetails } from './data/buildDetails.js'

async function seed() {
  await connectDB()
  const docs = cafes.map(({ isNew, id, ...cafe }) => ({
    ...cafe,
    newlyOpened: isNew,                              // the database calls it newlyOpened
    addedAt: new Date(Date.UTC(2026, 10, id)),       // higher id = added more recently
    ...buildDetails({ ...cafe, id }),                // gallery, menu, hours, sample reviews
  }))
  const ops = docs.map(({ rating, reviews, ...rest }) => ({
    updateOne: {
      filter: { name: rest.name, city: rest.city },
      update: {
        $set: { ...rest, sampleRating: rating, sampleReviews: reviews },
        $setOnInsert: { rating, reviews, realReviews: 0 }, // only for brand-new cafés
      },
      upsert: true,
    },
  }))
  const result = await Cafe.bulkWrite(ops)
  console.log(`Seeded ${docs.length} cafés (${result.upsertedCount} new, ${result.modifiedCount} updated)`)
  await mongoose.disconnect()
}

seed().catch((err) => { console.error('Seed failed:', err.message); process.exit(1) })
