// Rules for the review endpoints.
import { z } from 'zod'

const objectId = (label) => z.string().regex(/^[a-f\d]{24}$/i, `Invalid ${label} id`)

export const cafeIdParams = z.object({ id: objectId('café') })
export const reviewParams = z.object({ id: objectId('café'), reviewId: objectId('review') })

// GET /api/cafes/:id/reviews?page=1&limit=10&sort=newest
export const listQuery = z.object({
  sort: z.enum(['newest', 'highest', 'lowest']).default('newest'),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
})

const rating = z.coerce.number().int('Rating must be a whole number').min(1, 'Rating is 1 to 5').max(5, 'Rating is 1 to 5')
const text = z.string().trim().min(10, 'Write at least 10 characters').max(1000, 'Keep it under 1000 characters')

export const createBody = z.object({ rating, text })
export const updateBody = z.object({ rating: rating.optional(), text: text.optional() })
  .refine((b) => b.rating !== undefined || b.text !== undefined, 'Send a rating or text to change')
