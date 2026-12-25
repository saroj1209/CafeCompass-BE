// Rules for the "my account" endpoints.
import { z } from 'zod'
import { CITIES } from '../models/Cafe.js'

const isId = (s) => /^[a-f\d]{24}$/i.test(s)

// /api/me/saved/:cafeId
export const cafeParams = z.object({ cafeId: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid café id') })

// POST /api/me/saved/merge  { ids: [...] }   (cafés a guest saved before logging in)
// Anything that is not a valid id (for example old numeric ids) is dropped silently.
export const mergeBody = z.object({ ids: z.array(z.string()).max(200).transform((ids) => ids.filter(isId)) })

// PATCH /api/me  { name?, city? }
export const profileBody = z.object({
  name: z.string().trim().min(1, 'Enter your name').max(60).optional(),
  city: z.enum([...CITIES, 'All areas']).optional(),
}).refine((b) => b.name !== undefined || b.city !== undefined, 'Send a name or a city')
