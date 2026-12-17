import { randomBytes, createCipheriv, createDecipheriv } from 'node:crypto'
import { env } from '../config/env.js'

const key = Buffer.from(env.TOTP_KEY, 'hex')
export function seal(secret) {
  const iv = randomBytes(12)
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const data = Buffer.concat([cipher.update(secret), cipher.final()])
  return Buffer.concat([iv, cipher.getAuthTag(), data]).toString('base64')
}
export function unseal(box) {
  const data = Buffer.from(box, 'base64')
  const cipher = createDecipheriv('aes-256-gcm', key, data.subarray(0, 12))
  cipher.setAuthTag(data.subarray(12, 28))
  return Buffer.concat([cipher.update(data.subarray(28)), cipher.final()]).toString()
}
