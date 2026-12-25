// SERVICE: the mock recommendation engine (weighted matching on sample vibe tags). No AI model is connected.
// To use a real AI service later, replace the body of recommend() and keep the same return shape.
import Cafe from '../models/Cafe.js'
import { LIST_EXCLUDE } from './cafe.service.js'
import { km } from '../utils/geo.js'
import { MOODS, PURPOSES, CALM_TAGS, LIVELY_TAGS, RULES, BUDGET_WORDS, VIBE_LABELS } from '../utils/moodRules.js'

const WEIGHT = { mood: 1.5, purpose: 2, ambience: 2.5, text: 2 } // how much each kind of match is worth
const price = (n) => '₹'.repeat(n)

// Scores ONE café against the preferences. Returns null if it does not fit at all.
function scoreCafe(cafe, p, words) {
  const reasons = [], drawbacks = [], matched = new Set()
  let score = 0

  // Add points for every vibe tag the café has that the user asked for.
  const hit = (vibes, weight, why) => {
    const m = vibes.filter((v) => cafe.vibes.includes(v))
    if (!m.length) return
    score += weight * m.length
    m.forEach((v) => matched.add(v))
    reasons.push(`${why}: ${m.map((v) => VIBE_LABELS[v]).join(', ')}`)
  }
  p.moods.forEach((m) => hit(MOODS[m], WEIGHT.mood, `Fits your ${m} mood`))
  p.purposes.forEach((x) => hit(PURPOSES[x], WEIGHT.purpose, `Tagged for ${x === 'friends' ? 'hanging out' : x}`))
  hit(p.ambience, WEIGHT.ambience, 'Has the ambience you picked')
  RULES.filter((r) => r.words.some((w) => words.includes(w))).forEach((r) => hit(r.vibes, WEIGHT.text, 'From your description'))

  // Noise: we only have tags, so say so honestly.
  if (p.noise === 'quiet' || p.noise === 'lively') {
    const tags = p.noise === 'quiet' ? CALM_TAGS : LIVELY_TAGS
    if (tags.some((v) => cafe.vibes.includes(v))) { score += 1; reasons.push(`${p.noise === 'quiet' ? 'Calm' : 'Lively'}-leaning tags (noise level is not verified)`) }
  }
  if (p.noise) drawbacks.push('Noise level has not been verified for this café')

  // Budget: a bonus when it fits, a penalty when it does not.
  const cap = p.budget || (words.some((w) => BUDGET_WORDS.includes(w)) ? 2 : 0)
  if (cap) {
    if (cafe.price <= cap) { score += 1; reasons.push(`Within your budget (${price(cafe.price)})`) }
    else { score -= 3; drawbacks.push(`Priced above your budget (${price(cafe.price)})`) }
  }

  // Distance: a hard limit, plus a bonus for being close.
  let distanceKm = null
  if (p.origin) {
    distanceKm = km(p.origin, cafe)
    if (p.maxKm && distanceKm > p.maxKm) return null
    if (p.maxKm) { score += 1 + (1 - distanceKm / p.maxKm); reasons.push(`About ${distanceKm.toFixed(1)} km away`) }
  }

  if (score <= 0) return null
  score += (cafe.rating - 4) * 1.5 // rating breaks ties
  if (cafe.vibes.includes('rooftop')) drawbacks.push('Open-air seating, so weather dependent (sample note)')
  if (!cafe.menu) drawbacks.push('Menu not listed yet')
  if (cafe.rating < 4.4) drawbacks.push('Rated lower than most sample cafés')
  return { cafe, score: Math.round(score * 100) / 100, matched: [...matched].map((v) => VIBE_LABELS[v]), reasons, drawbacks, distanceKm }
}

export async function recommend(prefs) {
  const filter = prefs.city && prefs.city !== 'All areas' ? { city: prefs.city } : {}
  const cafes = await Cafe.find(filter).select(LIST_EXCLUDE)
  const words = prefs.text.toLowerCase().match(/[a-z]+/g) ?? []

  const ranked = cafes.map((c) => scoreCafe(c, prefs, words)).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 6)
  // Match levels are relative to the best result of THIS search.
  const top = ranked[0]?.score ?? 1
  const results = ranked.map((r) => ({ ...r, level: r.score >= top * 0.85 ? 'Strong match' : r.score >= top * 0.6 ? 'Good match' : 'Partial match' }))
  return { results, usedDistance: Boolean(prefs.origin && prefs.maxKm) }
}
