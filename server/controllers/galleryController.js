const Gallery = require('../models/Gallery')
const cloudinary = require('../config/cloudinary')
const fs = require('fs')
const path = require('path')

exports.uploadImage = async (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'No file uploaded' })

  const localPath = req.file.path
  let imageUrl
  try {
    if (cloudinary.config().cloud_name) {
      const result = await cloudinary.uploader.upload(localPath, { folder: 'azurea/gallery' })
      imageUrl = result.secure_url
      fs.unlinkSync(localPath)
    } else {
      imageUrl = `/uploads/${path.basename(localPath)}`
    }
  } catch (err) {
    console.error('Cloudinary upload failed', err)
  }

  const record = await Gallery.create({ imageUrl })
  res.status(201).json(record)
}

exports.listGallery = async (req, res) => {
  const images = await Gallery.find().sort({ createdAt: -1 })
  res.json(images)
}

exports.deleteImage = async (req, res) => {
  const img = await Gallery.findById(req.params.id)
  if (!img) return res.status(404).json({ message: 'Image not found' })
  await img.remove()
  res.json({ message: 'Image removed' })
}
