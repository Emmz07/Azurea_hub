const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/authMiddleware')
const upload = require('../middleware/uploadMiddleware')
const eventController = require('../controllers/eventController')

// Public listing
router.get('/', eventController.listEvents)
router.get('/:id', eventController.getEvent)

// Protected CRUD
router.post('/', protect, upload.single('image'), eventController.createEvent)
router.put('/:id', protect, upload.single('image'), eventController.updateEvent)
router.delete('/:id', protect, eventController.deleteEvent)

module.exports = router
