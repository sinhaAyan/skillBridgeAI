import 'dotenv/config'
import app from './src/app'
import connectDB from './src/config/database'
import { requiredEnv } from './src/config/env'

async function start() {
  requiredEnv('JWT_SECRET')
  await connectDB()
  const port = process.env.PORT || 3000
  app.listen(port, () => console.log(`Server is running on port ${port}`))
}

start().catch((error: unknown) => {
  console.error(error)
  process.exitCode = 1
})
