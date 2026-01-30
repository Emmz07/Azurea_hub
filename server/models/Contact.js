const mongoose = require('mongoose')

const contactSchema = new mongoose.Schema({
  address: { type: String, default: '' },
  phone: { type: String, default: '' },
  openingHours: { type: String, default: '' },
  updatedAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Contact', contactSchema)
