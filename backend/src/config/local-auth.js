import { readFileSync } from 'node:fs'
import { createPublicKey } from 'node:crypto'
import { env } from './env.js'

// Optional trusted key for the local MySQL 8.4 instance only.
export function localAuth() {
  if (env.DB_HOST !== '127.0.0.1' || Number(env.DB_PORT) !== 3306) return {}
  let key
  try {
    key = readFileSync(new URL('../../mysql-public.pem', import.meta.url), 'utf8')
  } catch (error) {
    if (error.code === 'ENOENT') return {}
    throw error
  }
  if (!key.trim().startsWith('-----BEGIN PUBLIC KEY-----') || createPublicKey(key).asymmetricKeyType !== 'rsa') {
    throw new Error('Expected the local MySQL public_key.pem file in backend/mysql-public.pem.')
  }
  return { serverPublicKey: key }
}
