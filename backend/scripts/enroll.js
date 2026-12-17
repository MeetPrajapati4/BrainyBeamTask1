import { input, password } from '@inquirer/prompts'
import bcrypt from 'bcryptjs'
import otplib from 'otplib'
import QRCode from 'qrcode'
import { credentials } from '../src/validators/auth.js'
import { db } from '../src/config/database.js'
import { seal } from '../src/utils/encryption.js'
import { createAdmin, createCustomer } from '../src/models/user.js'

const { authenticator } = otplib
async function enroll() {
  const customer = process.argv[2] === '--customer'
  const value = credentials.validate({
    email: await input({ message: customer ? 'Customer email' : 'Admin email' }),
    password: await password({ message: 'New password (10+ characters, max 72 bytes)' })
  })
  if (value.error) throw Error('Check email and password length.')
  if (customer) {
    await createCustomer(value.value.email, await bcrypt.hash(value.value.password, 12))
    console.log('Customer created.')
    return
  }
  const secret = authenticator.generateSecret()
  console.log(await QRCode.toString(authenticator.keyuri(value.value.email,'UmamiGo',secret),
    { type: 'terminal', small: true }))
  const code = await input({ message: 'Scan privately, then enter your six-digit code' })
  if (!authenticator.check(code, secret)) throw Error('Code rejected')
  await createAdmin(value.value.email, await bcrypt.hash(value.value.password, 12), seal(secret))
  console.log('Admin created. Clear terminal history and use the next code for sign-in.')
}
try { await enroll() } catch (e) {
  console.error('Enrollment failed. Check input, unique email and database.', e.code || '')
  process.exitCode = 1
} finally { await db.end() }
