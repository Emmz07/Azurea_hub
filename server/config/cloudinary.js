const cloudinary = require('cloudinary').v2

// Cloudinary config using CLOUDINARY_URL env var or individual vars
if (process.env.CLOUDINARY_URL) {
  cloudinary.config({ secure: true })
} else if (process.env.CLOUDINARY_CLOUD_NAME) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  })
}

module.exports = cloudinary
