const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/authMiddleware')
const contactController = require('../controllers/contactController')

router.get('/', contactController.getContact)
router.put('/', protect, contactController.updateContact)

module.exports = router
