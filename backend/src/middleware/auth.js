import { allowed } from '../utils/policy.js'

const required = { error: 'Sign in again.' }

export function guard(role, { verify, profile }) {
  return async (req, res, next) => {
    const bearer = req.get('authorization')?.match(/^Bearer (\S+)$/i)?.[1]
    const claims = bearer && verify(bearer)
    if (claims?.kind !== 'access') return res.status(401).json(required)
    const user = await profile(claims.sub)
    if (!allowed(user, claims, role)) return res.status(403).json({ error: 'Access denied.' })
    req.user = user
    next()
  }
}
