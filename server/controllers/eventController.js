const Event = require('../models/Event')
const cloudinary = require('../config/cloudinary')
const fs = require('fs')
const path = require('path')

// Create an event (admin)
exports.createEvent = async (req, res) => {
  const { title, description, date } = req.body
  let imageUrl

  if (req.file) {
    // Prepare for Cloudinary: upload then remove local file
    const localPath = req.file.path
    try {
      if (cloudinary.config().cloud_name) {
        const result = await cloudinary.uploader.upload(localPath, { folder: 'azurea/events' })
        imageUrl = result.secure_url
        fs.unlinkSync(localPath)
      } else {
        // fallback to local URL
        imageUrl = `/uploads/${path.basename(localPath)}`
      }
    } catch (err) {
      console.error('Image upload failed', err)
    }
  }

  const event = await Event.create({ title, description, date, imageUrl })
  res.status(201).json(event)
}

exports.listEvents = async (req, res) => {
  const events = await Event.find().sort({ date: -1 })
  res.json(events)
}

exports.getEvent = async (req, res) => {
  const event = await Event.findById(req.params.id)
  if (!event) return res.status(404).json({ message: 'Event not found' })
  res.json(event)
}

exports.updateEvent = async (req, res) => {
  const { title, description, date } = req.body
  const event = await Event.findById(req.params.id)
  if (!event) return res.status(404).json({ message: 'Event not found' })

  if (req.file) {
    const localPath = req.file.path
    try {
      if (cloudinary.config().cloud_name) {
        const result = await cloudinary.uploader.upload(localPath, { folder: 'azurea/events' })
        event.imageUrl = result.secure_url
        fs.unlinkSync(localPath)
      } else {
        event.imageUrl = `/uploads/${path.basename(localPath)}`
      }
    } catch (err) {
      console.error('Image upload failed', err)
    }
  }

  event.title = title || event.title
  event.description = description || event.description
  event.date = date || event.date
  await event.save()
  res.json(event)
}

exports.deleteEvent = async (req, res) => {
  const event = await Event.findById(req.params.id)
  if (!event) return res.status(404).json({ message: 'Event not found' })
  await event.remove()
  res.json({ message: 'Event removed' })
}
