const Contact = require('../models/Contact')

exports.getContact = async (req, res) => {
  let doc = await Contact.findOne()
  if (!doc) {
    doc = await Contact.create({})
  }
  res.json(doc)
}

exports.updateContact = async (req, res) => {
  let doc = await Contact.findOne()
  if (!doc) doc = await Contact.create({})
  const { address, phone, openingHours } = req.body
  doc.address = address || doc.address
  doc.phone = phone || doc.phone
  doc.openingHours = openingHours || doc.openingHours
  doc.updatedAt = Date.now()
  await doc.save()
  res.json(doc)
}
