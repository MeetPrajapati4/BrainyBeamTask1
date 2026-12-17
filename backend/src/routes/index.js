import { Router } from 'express'
import { rateLimit } from 'express-rate-limit'
import { parseImage } from '../middleware/upload.js'
import { upload } from '../controllers/upload.js'
import { me } from '../controllers/auth.js'

export const customer = Router()
export const admin = Router()
export const uploads = Router()

customer.get('/me', me)
admin.get('/me', me)
uploads.post('/', rateLimit({
  windowMs: 60000, limit: 10, message: { error: 'Try again in a minute.' }
}), parseImage, upload)
