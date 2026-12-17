import { localAuth } from './local-auth.js'
import mysql from 'mysql2/promise'
import { env } from './env.js'

export const db = mysql.createPool({
  ...localAuth(),
  host: env.DB_HOST, port: Number(env.DB_PORT || 3306), user: env.DB_USER,
  password: env.DB_PASSWORD, database: env.DB_NAME, connectionLimit: 8, connectTimeout: 3000
})
export async function sql(query, params = []) {
  const [result] = await db.execute(query, params)
  return result
}
