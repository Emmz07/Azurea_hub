require('dotenv').config()
require('express-async-errors')
const express = require('express')
const helmet = require('helmet')
const cors = require('cors')
const path = require('path')

const connectDB = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const eventRoutes = require('./routes/eventRoutes')
const menuRoutes = require('./routes/menuRoutes')
const galleryRoutes = require('./routes/galleryRoutes')
const contactRoutes = require('./routes/contactRoutes')
const { errorHandler, notFound } = require('./utils/errorHandler')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')

const app = express()

// Basic security and parsing
app.use(helmet())
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Static uploads folder (temporary storage)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// Connect to DB
connectDB()

// Routes
// Logging
app.use(morgan('tiny'))

// Rate limit for auth endpoints
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 20,
  message: { message: 'Too many auth attempts, please try again later' }
})

app.use('/api/auth', authLimiter, authRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/menu', menuRoutes)
app.use('/api/gallery', galleryRoutes)
app.use('/api/contact', contactRoutes)

// Health
app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

// Error handlers
app.use(notFound)
app.use(errorHandler)

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
