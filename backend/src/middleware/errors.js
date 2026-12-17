export function errors(err, _req, res, _next) {
  if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Account already exists.' })
  if (err.code === 'LIMIT_FILE_SIZE' || err.status === 413) return res.status(413).json({ error: 'Request too large.' })
  if (err.name === 'MulterError' || err.status === 400) return res.status(400).json({ error: 'Invalid request.' })
  res.status(500).json({ error: 'Service unavailable.' })
}
