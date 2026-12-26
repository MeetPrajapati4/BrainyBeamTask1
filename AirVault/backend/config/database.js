import mysql from 'mysql2/promise'
import { env } from './env.js'

export const pool = mysql.createPool({
  host: env.DB_HOST,
  port: env.DB_PORT,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10
})

export async function connectDB() {
  try {
    const conn = await pool.getConnection()
    conn.release()
    console.log(`MySQL connected (${env.DB_HOST}:${env.DB_PORT}/${env.DB_NAME})`)
    return true
  } catch (err) {
    console.warn(`MySQL standby (Task 2 runs with API: none): ${err.message}`)
    return false
  }
}
