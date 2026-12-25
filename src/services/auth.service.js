// SERVICE: account logic. Knows about passwords, tokens and the database, nothing about req/res.
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import ApiError from '../utils/ApiError.js'
import { env } from '../config/env.js'

export async function register({ name, email, password }) {
  if (await User.findOne({ email })) throw new ApiError(409, 'An account with this email already exists')
  const passwordHash = await bcrypt.hash(password, 10) // 10 = how much work the hashing does
  return User.create({ name, email, passwordHash })
}

export async function login({ email, password }) {
  const user = await User.findOne({ email }).select('+passwordHash')
  const ok = user && (await bcrypt.compare(password, user.passwordHash))
  // Same message for "no such email" and "wrong password", so attackers learn nothing.
  if (!ok) throw new ApiError(401, 'Invalid email or password')
  return user
}

export const signToken = (user) => jwt.sign({ sub: user.id }, env.jwtSecret, { expiresIn: `${env.sessionDays}d` })
export const verifyToken = (token) => jwt.verify(token, env.jwtSecret)
export const getUserById = (id) => User.findById(id)
