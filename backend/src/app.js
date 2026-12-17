import cors from 'cors'
import helmet from 'helmet'
import { createHttpApp } from './http.js'
import { env } from './config/env.js'
import { sql } from './config/database.js'
import { verify } from './services/token.js'
import { profile } from './models/user.js'
import { auth } from './routes/auth.js'
import { customer, admin, uploads } from './routes/index.js'

export const app = createHttpApp({
  security: [helmet(), cors({ origin: (env.ORIGINS || '').split(',').map(s => s.trim()) })],
  sql, verify, profile, auth, customer, admin, uploads
})
