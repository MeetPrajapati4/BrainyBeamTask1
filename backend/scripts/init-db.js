import { localAuth } from '../src/config/local-auth.js'
import { readFile } from 'node:fs/promises'
import { input, password } from '@inquirer/prompts'
import mysql from 'mysql2/promise'
import { env } from '../src/config/env.js'

// Local bootstrap only. The server never receives the provisioning credentials.
if (env.DB_HOST !== '127.0.0.1' || env.DB_NAME !== 'umamigo' || env.DB_USER !== 'umamigo_app') {
  throw Error('This helper is for the default local database only. Apply database/schema.sql manually.')
}
if (!env.DB_PASSWORD) throw Error('Set the app password in backend/.env first.')
let stage = 'administrator login'
let db
try {
  db = await mysql.createConnection({
    ...localAuth(),
    host: env.DB_HOST, port: Number(env.DB_PORT),
    user: await input({ message: 'Local MySQL administrator', default: 'root' }),
    password: await password({ message: 'Local MySQL administrator password' })
  })
  stage = 'schema and grants'
  await db.query('CREATE DATABASE IF NOT EXISTS umamigo CHARACTER SET utf8mb4')
  await db.query('USE umamigo')
  const script = await readFile(new URL('../database/schema.sql', import.meta.url), 'utf8')
  for (const statement of script.split(';').map(s => s.trim()).filter(Boolean)) {
    await db.query(statement)
  }
  await db.query("CREATE USER IF NOT EXISTS 'umamigo_app'@'127.0.0.1' IDENTIFIED BY ?", [env.DB_PASSWORD])
  await db.query("GRANT SELECT, INSERT, UPDATE ON umamigo.* TO 'umamigo_app'@'127.0.0.1'")
  stage = 'application login'
  const app = await mysql.createConnection({
    ...localAuth(),
    host: env.DB_HOST, port: Number(env.DB_PORT), user: env.DB_USER,
    database: env.DB_NAME, password: env.DB_PASSWORD
  })
  await app.end()
  console.log('MySQL is ready. Run npm run dev.')
} catch (error) {
  console.error('Local setup failed at', stage, error.code || 'check settings',
    'Check the service, privileges and backend/.env. Existing app passwords are never reset.')
  process.exitCode = 1
} finally { if (db) await db.end() }
