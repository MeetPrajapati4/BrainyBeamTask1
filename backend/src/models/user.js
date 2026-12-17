import { sql } from '../config/database.js'

export async function profile(id) {
  const [row] = await sql('SELECT id,email,role FROM users WHERE id=?', [id])
  return row
}

export async function createCustomer(email, hash) {
  const result = await sql('INSERT INTO users(email,password_hash) VALUES(?,?)', [email, hash])
  return { id: result.insertId, role: 'customer' }
}

export function createAdmin(email, hash, box) {
  return sql("INSERT INTO users(email,password_hash,role,totp_box,last_step) VALUES(?,?,'admin',?,?)",
    [email, hash, box, Math.floor(Date.now() / 30000)])
}

export async function findLogin(email, role) {
  const [row] = await sql('SELECT id,password_hash,role FROM users WHERE email=? AND role=?', [email, role])
  return row
}

export async function findAdmin(id) {
  const [row] = await sql("SELECT id,role,totp_box FROM users WHERE id=? AND role='admin'", [id])
  return row
}

// Only the most recent password check is valid for this admin.
export async function startChallenge(id, nonce) {
  await sql('INSERT INTO admin_challenges(user_id,nonce) VALUES(?,?) ON DUPLICATE KEY UPDATE nonce=?',
    [id, nonce, nonce])
}

// Single atomic update prevents two simultaneous requests using the same code or challenge.
export async function consumeStep(id, step, nonce) {
  const result = await sql(
    `UPDATE users u JOIN admin_challenges c ON c.user_id = u.id
     SET u.last_step = ?, c.nonce = NULL
     WHERE u.id = ? AND u.role = 'admin' AND u.last_step < ? AND c.nonce = ?`,
    [step, id, step, nonce])
  return result.affectedRows > 0
}
