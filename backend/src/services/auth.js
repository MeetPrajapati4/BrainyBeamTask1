import { randomUUID } from 'node:crypto'
import bcrypt from 'bcryptjs'
import otplib from 'otplib'
import { unseal } from '../utils/encryption.js'
import { token, verify } from './token.js'
import { findLogin, findAdmin, startChallenge, consumeStep } from '../models/user.js'

const { authenticator } = otplib
const dummy = bcrypt.hashSync('timing-padding', 12)


export async function signIn({ email, password }, role) {
  const user = await findLogin(email, role)
  const matches = await bcrypt.compare(password, user?.password_hash || dummy)
  if (!matches || !user) return null
  if (role === 'customer') return { token: token(user, 'access') }
  const nonce = randomUUID()
  await startChallenge(user.id, nonce)
  return { challenge: token(user, 'challenge', false, nonce) }
}

export async function verifyAdmin({ challenge, code }) {
  const claims = verify(challenge)
  if (claims?.kind !== 'challenge' || claims.role !== 'admin' || !claims.jti) return null
  const user = await findAdmin(claims.sub)
  const step = Math.floor(Date.now() / 30000)
  const otp = authenticator.clone()
  otp.options = { epoch: step * 30000, window: 0 }
  if (!user || !otp.check(code, unseal(user.totp_box))) return null
  if (!await consumeStep(user.id, step, claims.jti)) return null
  return { token: token(user, 'access', true) }
}
