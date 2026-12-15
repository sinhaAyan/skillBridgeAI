import express from 'express'
import cookieParser from 'cookie-parser'    // Import cookie-parser for parsing cookies
import authRouter from './routes/auth.routes'  // Import the authRouter for handling authentication routes

const app = express()  // Create an instance of the Express application

app.use(express.json()) // Middleware to parse incoming JSON requests
app.use(cookieParser()) // Middleware to parse cookies from incoming requests
app.use('/api/auth', authRouter) // Use the authRouter for routes starting with /api/auth

app.get('/', (_req, res) => {  // Define a GET route for the root path
  res.send('Hello, World!')
})

export default app
