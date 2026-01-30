const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/authMiddleware')
const upload = require('../middleware/uploadMiddleware')
const galleryController = require('../controllers/galleryController')

router.get('/', galleryController.listGallery)

// Protected upload and delete
router.post('/', protect, upload.single('image'), galleryController.uploadImage)
router.delete('/:id', protect, galleryController.deleteImage)

module.exports = router
