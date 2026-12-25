// VALIDATORS: the rules for what a request may contain (written with the "zod" library).
// If a request breaks a rule, validate.js stops it with a 400 error before it reaches a controller.
import { z } from 'zod'
import { CITIES, VIBES } from '../models/Cafe.js'

const SORTS = ['recommended', 'rating', 'reviews', 'newest', 'price']
// An empty value (?city=) counts as "not provided".
const optional = (schema) => z.preprocess((v) => (v === '' ? undefined : v), schema.optional())
const yes = z.enum(['true', 'false']).transform((v) => v === 'true')

// GET /api/cafes?city=Thane&vibe=study&minRating=4.5&price=1,2&sort=rating&page=1&limit=20
export const listQuery = z.object({
  city: optional(z.enum([...CITIES, 'All areas']).transform((c) => (c === 'All areas' ? undefined : c))),
  vibe: optional(z.enum(VIBES)),
  q: optional(z.string().trim().max(60)),
  minRating: optional(z.coerce.number().min(0).max(5)),
  price: optional(z.string().regex(/^[1-3](,[1-3])*$/, 'use 1, 2 or 3, separated by commas').transform((s) => s.split(',').map(Number))),
  trending: optional(yes),
  isNew: optional(yes),
  menu: optional(yes),
  sort: z.enum(SORTS).default('recommended'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(50),
})

// GET /api/cafes/:id  (a MongoDB id is 24 hex characters)
export const idParams = z.object({ id: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid café id') })
