import mongoose from 'mongoose'
import { requiredEnv } from './env'

export default async function connectDB() {
  await mongoose.connect(requiredEnv('MONGO_URI'))
  console.log('Connected to MongoDB')
}
