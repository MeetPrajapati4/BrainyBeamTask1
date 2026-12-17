import { saveUpload } from '../services/upload.js'

export async function upload(req, res) {
  const file = req.file
  if (!file || !['image/png', 'image/jpeg'].includes(file.mimetype)) {
    return res.status(415).json({ error: 'Choose a PNG or JPEG image.' })
  }
  const result = await saveUpload(file, req.user.id)
  if (!result) return res.status(415).json({ error: 'Use a readable JPEG or PNG up to 24 megapixels.' })
  res.status(201).json(result)
}
