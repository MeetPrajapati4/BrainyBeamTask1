export function health(_req, res) {
  res.json({ status: 'ok' })
}

export function readiness(sql) {
  return async (_req, res) => {
    try {
      await sql('SELECT id FROM users LIMIT 1')
      await sql('SELECT id FROM uploads LIMIT 1')
      await sql('SELECT user_id FROM admin_challenges LIMIT 1')
      res.json({ database: 'ready' })
    } catch {
      res.status(503).json({ database: 'unavailable' })
    }
  }
}
