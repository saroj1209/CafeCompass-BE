// Rules for registering an uploaded photo. These are the values Cloudinary returns after an upload.
import { z } from 'zod'

export const photoParams = z.object({ photoId: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid photo id') })

export const addBody = z.object({
  publicId: z.string().min(5).max(200),
  version: z.coerce.number().int().positive(),
  format: z.enum(['jpg', 'jpeg', 'png', 'webp']),
  signature: z.string().min(20).max(128),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
})
