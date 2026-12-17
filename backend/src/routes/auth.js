import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { login, verifyAdmin } from '../controllers/auth.js'

export const auth = Router()
auth.use(rateLimit({ windowMs: 60000, limit: 15, message: { error: 'Try again in a minute.' } }))
auth.post('/customer/login', login('customer'))
auth.post('/admin/login', login('admin'))
auth.post('/admin/verify', verifyAdmin)
