import test from 'node:test'
import assert from 'node:assert/strict'
import { once } from 'node:events'
import { Router } from 'express'
import { createHttpApp } from '../src/http.js'

// Exercise the actual Express mount points with isolated identity and database fixtures.
test('Express routing and private data boundaries', async t => {
  const tokens = new Map([
    ['customer', { sub: '1', role: 'customer', kind: 'access' }],
    ['admin', { sub: '2', role: 'admin', kind: 'access', mfa: true }],
    ['first', { sub: '2', role: 'admin', kind: 'challenge' }],
    ['unverified', { sub: '2', role: 'admin', kind: 'access', mfa: false }]
  ])
  const respond = (req, res) => res.json(req.user)
  const app = createHttpApp({
    security: [], sql: async () => { throw Error('Offline') },
    verify: key => tokens.get(key),
    profile: async id => ({ id: Number(id), role: id === '1' ? 'customer' : 'admin' }),
    customer: Router().get('/me', respond),
    admin: Router().get('/me', respond),
    auth: Router(), uploads: Router().post('/', respond)
  })
  const server = app.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => server.close())
  for (const [route, token, expected] of [
    ['health', null, 200], ['ready', null, 503],
    ['customer/me', null, 401], ['customer/me', 'customer', 200],
    ['admin/me', null, 401], ['admin/me', 'invalid', 401],
    ['admin/me', 'customer', 403],
    ['admin/me', 'first', 401], ['admin/me', 'unverified', 403],
    ['admin/me', 'admin', 200], ['uploads', null, 401],
    ['uploads', 'admin', 403], ['uploads', 'customer', 200]
  ]) {
    await t.test(route + ' as ' + (token || 'guest'), async () => {
      const res = await fetch('http://127.0.0.1:' + server.address().port + '/api/' + route, {
        method: route === 'uploads' ? 'POST' : 'GET',
        headers: token ? { Authorization: 'Bearer ' + token } : {}
      })
      assert.equal(res.status, expected)
      const body = await res.json()
      if (expected >= 400) assert.equal(body.id, undefined)
      if (route === 'health') assert.deepEqual(body, { status: 'ok' })
      assert.equal(res.headers.get('cache-control'), 'no-store')
    })
  }
})
