import { sql } from '../config/database.js'

export function insertUpload(id, ownerId, mime, bytes) {
  return sql('INSERT INTO uploads(id,owner_id,mime,bytes) VALUES(?,?,?,?)', [id, ownerId, mime, bytes])
}
