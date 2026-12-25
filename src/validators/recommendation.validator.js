// Rules for POST /api/recommendations. Every preference is optional, but at least one is needed.
import { z } from 'zod'
import { CITIES, VIBES } from '../models/Cafe.js'
import { MOODS, PURPOSES } from '../utils/moodRules.js'

const optional = (schema) => schema.nullish().transform((v) => v ?? undefined) // null and missing both mean "skipped"

export const recommendBody = z.object({
  moods: z.array(z.enum(Object.keys(MOODS))).max(5).default([]),
  purposes: z.array(z.enum(Object.keys(PURPOSES))).max(5).default([]),
  ambience: z.array(z.enum(VIBES)).max(10).default([]),
  noise: optional(z.enum(['quiet', 'moderate', 'lively'])),
  budget: optional(z.number().int().min(1).max(3)),
  maxKm: optional(z.number().min(1).max(200)),
  text: z.string().trim().max(500).default(''),
  city: optional(z.enum([...CITIES, 'All areas'])),
  origin: optional(z.object({ lat: z.number().min(-90).max(90), lng: z.number().min(-180).max(180) })),
}).superRefine((b, ctx) => {
  if (!(b.moods.length || b.purposes.length || b.ambience.length || b.noise || b.budget || b.maxKm || b.text)) {
    ctx.addIssue({ code: 'custom', message: 'Choose at least one preference or describe what you want' })
  }
  if (b.maxKm && !b.origin) ctx.addIssue({ code: 'custom', path: ['origin'], message: 'origin is required when maxKm is set' })
})
