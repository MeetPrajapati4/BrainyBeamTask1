import { insertUpload } from '../models/upload.js'
import { normalizeImage } from '../utils/image.js'
import { randomUUID } from 'node:crypto'
import { mkdir, writeFile, unlink } from 'node:fs/promises'

export async function saveUpload(file, ownerId) {
  const image = await normalizeImage(file)
  if (!image) return null
  if (image.length > 5 * 1024 ** 2) throw Object.assign(new Error('Too large'), { status: 413 })
  const id = randomUUID()
  const folder = new URL('../../private-uploads/', import.meta.url)
  await mkdir(folder, { recursive: true, mode: 0o700 })
  const path = new URL(id, folder)
  await writeFile(path, image, { flag: 'wx', mode: 0o600 })
  try {
    await insertUpload(id, ownerId, file.mimetype, image.length)
  } catch (err) { await unlink(path); throw err }
  return { id, mime: file.mimetype, bytes: image.length }
}
