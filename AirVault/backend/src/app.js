import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import { env } from '../config/env.js'
import { connectDB, pool } from '../config/database.js'

const allowedOrigins = env.ORIGINS.split(',').map(s => s.trim()).filter(Boolean)

export const app = (() => {
  const instance = express()
  instance.disable('x-powered-by')
  instance.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin)) {
          callback(null, true)
        } else {
          callback(null, false)
        }
      }
    })
  )
  instance.use(express.json({ limit: '12kb' }))
  instance.use((_req, res, next) => {
    res.set('Cache-Control', 'no-store')
    res.set('X-Content-Type-Options', 'nosniff')
    next()
  })

  instance.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', database: 'mysql' })
  })

  instance.get('/api/ready', async (_req, res) => {
    try {
      await pool.query('SELECT 1')
      res.json({ database: 'mysql', status: 'ready' })
    } catch {
      res.status(503).json({ database: 'mysql', status: 'unavailable' })
    }
  })

  instance.use((_req, res) => res.status(404).json({ error: 'Route not found.' }))
  return instance
})()

const currentFile = fileURLToPath(import.meta.url)
const entryFile = process.argv[1] ? path.resolve(process.argv[1]) : ''

if (currentFile === entryFile) {
  connectDB()
  app.listen(env.PORT, () => {
    console.log(`API running at http://127.0.0.1:${env.PORT}`)
  })
}
