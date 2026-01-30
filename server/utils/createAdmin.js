/**
 * Utility script to create an admin user from environment variables.
 * Usage: npm run create-admin (reads ADMIN_EMAIL and ADMIN_PASSWORD from .env)
 */
require('dotenv').config()
const connectDB = require('../config/db')
const User = require('../models/User')
const bcrypt = require('bcrypt')

const run = async () => {
  await connectDB()
  const email = process.env.ADMIN_EMAIL
  const password = process.env.ADMIN_PASSWORD
  if (!email || !password) {
    console.error('Please set ADMIN_EMAIL and ADMIN_PASSWORD in your .env')
    process.exit(1)
  }

  const existing = await User.findOne({ email })
  if (existing) {
    console.log('Admin already exists')
    process.exit(0)
  }

  const hash = await bcrypt.hash(password, 10)
  const user = await User.create({ email, password: hash })
  console.log('Admin created:', user.email)
  process.exit(0)
}

run().catch(err => { console.error(err); process.exit(1) })
