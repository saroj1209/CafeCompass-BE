// SERVICE: everything that belongs to the logged-in user: saved cafés, recently viewed, profile.
import Cafe from '../models/Cafe.js'
import User from '../models/User.js'
import ApiError from '../utils/ApiError.js'
import { LIST_EXCLUDE } from './cafe.service.js'

const MAX_RECENT = 8
const ids = (list) => list.map(String) // ObjectIds -> plain strings for the frontend

async function assertCafeExists(cafeId) {
  if (!(await Cafe.exists({ _id: cafeId }))) throw new ApiError(404, 'Café not found')
}
// Mongo returns documents in any order; put them back in the order of the id list.
const inOrder = (idList, docs) => {
  const byId = new Map(docs.map((d) => [String(d._id), d]))
  return idList.map((id) => byId.get(String(id))).filter(Boolean)
}

// ---- saved cafés ----
export async function listSaved(user) {
  return inOrder(user.saved, await Cafe.find({ _id: { $in: user.saved } }).select(LIST_EXCLUDE))
}
export async function saveCafe(userId, cafeId) {
  await assertCafeExists(cafeId)
  const user = await User.findByIdAndUpdate(userId, { $addToSet: { saved: cafeId } }, { new: true }) // no duplicates
  return ids(user.saved)
}
export async function unsaveCafe(userId, cafeId) {
  const user = await User.findByIdAndUpdate(userId, { $pull: { saved: cafeId } }, { new: true })
  return ids(user.saved)
}
export async function clearSaved(userId) {
  const user = await User.findByIdAndUpdate(userId, { $set: { saved: [] } }, { new: true })
  return ids(user.saved)
}
export async function mergeSaved(userId, wanted) {
  const real = await Cafe.find({ _id: { $in: wanted } }).select('_id') // keep only cafés that exist
  const user = await User.findByIdAndUpdate(userId, { $addToSet: { saved: { $each: real.map((c) => c._id) } } }, { new: true })
  return ids(user.saved)
}

// ---- recently viewed ----
export async function listRecent(user) {
  return inOrder(user.recent, await Cafe.find({ _id: { $in: user.recent } }).select(LIST_EXCLUDE))
}
export async function markViewed(userId, cafeId) {
  await assertCafeExists(cafeId)
  await User.updateOne({ _id: userId }, { $pull: { recent: cafeId } }) // remove it if already there...
  const user = await User.findByIdAndUpdate(userId,                      // ...then put it first, keep 8
    { $push: { recent: { $each: [cafeId], $position: 0, $slice: MAX_RECENT } } }, { new: true })
  return ids(user.recent)
}
export async function clearRecent(userId) {
  const user = await User.findByIdAndUpdate(userId, { $set: { recent: [] } }, { new: true })
  return ids(user.recent)
}

// ---- profile ----
export const updateProfile = (userId, changes) => User.findByIdAndUpdate(userId, { $set: changes }, { new: true, runValidators: true })
