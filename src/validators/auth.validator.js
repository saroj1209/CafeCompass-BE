// Rules for the register and login forms.
import { z } from 'zod'

const email = z.string().trim().toLowerCase().email('Enter a valid email address')

export const registerBody = z.object({
  name: z.string().trim().min(1, 'Enter your name').max(60),
  email,
  password: z.string().min(8, 'Password must be at least 8 characters').max(72), // 72 = bcrypt's limit
})

export const loginBody = z.object({
  email,
  password: z.string().min(1, 'Enter your password'),
})
