const mongoose = require('mongoose')

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, default: 'cocktail' },
  price: { type: Number, required: true },
  available: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('MenuItem', menuItemSchema)
