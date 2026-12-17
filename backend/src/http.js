import express from 'express'
import { health, readiness } from './controllers/health.js'
import { guard } from './middleware/auth.js'
import { errors } from './middleware/errors.js'

// All protected subroutes inherit their role check here.
export function createHttpApp({ security, sql, verify, profile, auth, customer, admin, uploads }) {
  const app = express()
  app.disable('x-powered-by')
  app.use(...security, express.json({ limit: '12kb' }))
  app.use((_req, res, next) => { res.set('Cache-Control', 'no-store'); next() })
  app.get('/api/health', health)
  app.get('/api/ready', readiness(sql))
  app.use('/api/auth', auth)
  const customerOnly = guard('customer', { verify, profile })
  app.use('/api/customer', customerOnly, customer)
  app.use('/api/admin', guard('admin', { verify, profile }), admin)
  app.use('/api/uploads', customerOnly, uploads)
  app.use((_req, res) => res.status(404).json({ error: 'Route not found.' }))
  app.use(errors)
  return app
}
