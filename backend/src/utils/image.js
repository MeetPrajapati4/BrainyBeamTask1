import sharp from 'sharp'

// Decode and re-encode so saved bytes contain no EXIF location or trailing payload.
export async function normalizeImage(file) {
  try {
    const image = sharp(file.buffer, { limitInputPixels: 24000000, failOn: 'warning' })
    const info = await image.metadata()
    if (!['png', 'jpeg'].includes(info.format) || file.mimetype !== 'image/' + info.format) return null
    image.rotate().resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true })
    return await (info.format === 'png' ? image.png() : image.jpeg({ quality: 90 })).toBuffer()
  } catch { return null }
}
