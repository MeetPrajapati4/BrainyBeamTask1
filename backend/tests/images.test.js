import test from 'node:test'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import { normalizeImage } from '../src/utils/image.js'

test('rejects corrupt headers and incorrectly labeled images', async () => {
  const buffer = await sharp({ create: { width: 3, height: 2, channels: 3, background: 'green' } }).png().toBuffer()
  assert.equal(await normalizeImage({ buffer: buffer.subarray(0, 8), mimetype: 'image/png' }), null)
  assert.equal(await normalizeImage({ buffer, mimetype: 'image/jpeg' }), null)
  for (const format of ['png', 'jpeg']) {
    const bytes = await sharp(buffer).toFormat(format).withMetadata().toBuffer()
    const clean = await normalizeImage({ buffer: bytes, mimetype: 'image/' + format })
    assert.ok(Buffer.isBuffer(clean))
    const info = await sharp(clean).metadata()
    assert.equal(info.format, format)
    assert.equal(info.exif, undefined)
  }
})
