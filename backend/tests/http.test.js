import bcrypt from 'bcryptjs'
import sharp from 'sharp'
import { unlink } from 'node:fs/promises'
import test from 'node:test'
import assert from 'node:assert/strict'
import { randomUUID, randomBytes } from 'node:crypto'
import { once } from 'node:events'

test('MySQL HTTP smoke test', { skip: process.env.RUN_DB_TESTS !== '1' }, async t => {
  assert.equal(process.env.DB_NAME, 'umamigo_test', 'Use an isolated test database')
  process.env.JWT_SECRET = randomBytes(32).toString('hex')
  process.env.TOTP_KEY = randomBytes(32).toString('hex')
  const { app } = await import('../src/app.js')
  const { db, sql } = await import('../src/config/database.js')
  const { seal } = await import('../src/utils/encryption.js')
  const { authenticator } = (await import('otplib')).default
  const server = app.listen(0,'127.0.0.1')
  await once(server,'listening')
  const email = randomUUID() + '@example.org'
  const admin = 'owner-' + email
  let saved
  t.after(async () => {
    server.close()
    if (saved) {
      await sql('DELETE FROM uploads WHERE id=?', [saved])
      await unlink(new URL('../private-uploads/' + saved, import.meta.url))
    }
    await sql('DELETE FROM users WHERE email IN (?,?)',[email,admin])
    await db.end()
  })
  async function check(path, status, body, token) {
    const headers = token ? { Authorization: 'Bearer ' + token } : {}
    const form = body instanceof FormData
    if (body && !form) headers['Content-Type'] = 'application/json'
    const res = await fetch('http://127.0.0.1:' + server.address().port + '/api/' + path, {
      method: body ? 'POST' : 'GET', headers, body: form ? body : JSON.stringify(body)
    })
    assert.equal(res.status,status,path)
    return res.json()
  }
  await check('health',200)
  await check('ready',200)
  await check('admin/me',401)
  await check('customer/me',401)
  await check('uploads',401,{})
  const password = randomUUID()
  await sql('INSERT INTO users(email,password_hash) VALUES(?,?)',[email,await bcrypt.hash(password,12)])
  const customer = await check('auth/customer/login',200,{email,password})
  await check('customer/me',200,undefined,customer.token)
  await check('admin/me',403,undefined,customer.token)
  await check('auth/admin/login',401,{email,password})
  const form = new FormData()
  form.set('file',new Blob(['fake'],{type:'image/png'}),'bad.png')
  await check('uploads',415,form,customer.token)
  const png = await sharp({ create: { width: 4, height: 4, channels: 3, background: 'red' } }).png().toBuffer()
  form.set('file', new Blob([png], { type: 'image/png' }), 'test.png')
  saved = (await check('uploads',201,form,customer.token)).id
  assert.ok(saved)
  const secret = authenticator.generateSecret()
  await sql("INSERT INTO users(email,password_hash,role,totp_box) SELECT ?,password_hash,'admin',? FROM users WHERE email=?",
    [admin,seal(secret),email])
  const previous = await check('auth/admin/login',200,{email:admin,password})
  const { challenge } = await check('auth/admin/login',200,{email:admin,password})
  await check('admin/me',401,undefined,challenge)
  if (authenticator.timeRemaining() < 3) await new Promise(resolve => setTimeout(resolve,3100))
  const data = { challenge, code: authenticator.generate(secret) }
  await check('auth/admin/verify',401,{ ...data, challenge: previous.challenge })
  const wrong = data.code === '000000' ? '111111' : '000000'
  await check('auth/admin/verify',401,{ challenge, code: wrong })
  const session = await check('auth/admin/verify',200,data)
  await check('admin/me',200,undefined,session.token)
  await check('auth/admin/verify',401,data)
})
