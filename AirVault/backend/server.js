import { app } from './src/app.js'
import { connectDB } from './config/database.js'
import { env } from './config/env.js'

const PORT = env.PORT || 4000

connectDB()
app.listen(PORT, () => {
  console.log(`API running at http://127.0.0.1:${PORT}`)
})