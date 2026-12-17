import fs from 'node:fs'
import { randomBytes } from 'node:crypto'

const template = fs.readFileSync(new URL('../.env.example', import.meta.url), 'utf8')
const config = template.replace(/^(JWT_SECRET|TOTP_KEY|DB_PASSWORD)=$/gm, key => key + (key === 'DB_PASSWORD=' ? 'Aa1!' : '') + randomBytes(32).toString('hex'))
fs.writeFileSync(new URL('../.env', import.meta.url), config, { flag: 'wx', mode: 0o600 })
console.log('Created backend/.env. Run npm run db:init for a new local MySQL database.')
