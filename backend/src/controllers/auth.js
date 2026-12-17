import { credentials, second } from '../validators/auth.js'
import * as auth from '../services/auth.js'

const invalid = { error: 'Invalid credentials or expired code.' }


export function login(role) {
  return async (req, res) => {
    const { value, error } = credentials.validate(req.body)
    if (error) return res.status(400).json(invalid)
    const result = await auth.signIn(value, role)
    if (!result) return res.status(401).json(invalid)
    res.json(result)
  }
}

export async function verifyAdmin(req, res) {
  const { value, error } = second.validate(req.body)
  if (error) return res.status(400).json(invalid)
  const result = await auth.verifyAdmin(value)
  if (!result) return res.status(401).json(invalid)
  res.json(result)
}

export function me(req, res) {
  res.json(req.user)
}
