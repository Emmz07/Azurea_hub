const MenuItem = require('../models/MenuItem')

exports.createMenuItem = async (req, res) => {
  const { name, category, price, available } = req.body
  if (!name || price == null) return res.status(400).json({ message: 'Name and price are required' })
  const item = await MenuItem.create({ name, category, price: Number(price), available: available != null ? available : true })
  res.status(201).json(item)
}

exports.listMenu = async (req, res) => {
  const items = await MenuItem.find().sort({ name: 1 })
  res.json(items)
}

exports.getMenuItem = async (req, res) => {
  const item = await MenuItem.findById(req.params.id)
  if (!item) return res.status(404).json({ message: 'Menu item not found' })
  res.json(item)
}

exports.updateMenuItem = async (req, res) => {
  const item = await MenuItem.findById(req.params.id)
  if (!item) return res.status(404).json({ message: 'Menu item not found' })
  const { name, category, price, available } = req.body
  item.name = name || item.name
  item.category = category || item.category
  if (price != null) item.price = Number(price)
  if (available != null) item.available = available
  await item.save()
  res.json(item)
}

exports.deleteMenuItem = async (req, res) => {
  const item = await MenuItem.findById(req.params.id)
  if (!item) return res.status(404).json({ message: 'Menu item not found' })
  await item.remove()
  res.json({ message: 'Menu item removed' })
}
