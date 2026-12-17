import jwt from 'jsonwebtoken'
import { env } from '../config/env.js'

const identity = { issuer: 'umamigo', audience: 'umamigo-api' }
const secret = env.JWT_SECRET

export function token(user, kind, mfa = false, jti) {
  return jwt.sign({ role: user.role, kind, mfa, ...(jti ? { jti } : {}) }, secret, {
    ...identity, subject: String(user.id), algorithm: 'HS256',
    expiresIn: kind === 'challenge' ? '3m' : '15m'
  })
}
export function verify(value) {
  try { return jwt.verify(value, secret, { ...identity, algorithms: ['HS256'] }) }
  catch { return null }
}
