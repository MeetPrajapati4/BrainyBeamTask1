import dotenv from 'dotenv'
import { fileURLToPath } from 'node:url'

dotenv.config({ path: fileURLToPath(new URL('../../.env', import.meta.url)), quiet: true })
export const env = process.env
for (const key of ['JWT_SECRET', 'TOTP_KEY']) {
  if (!/^[a-f0-9]{64}$/i.test(env[key] || '')) throw Error('Run npm run setup and configure ' + key)
}
if (env.JWT_SECRET === env.TOTP_KEY) throw Error('Keys must be distinct')
