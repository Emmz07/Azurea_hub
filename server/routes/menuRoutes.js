const express = require('express')
const router = express.Router()
const { protect } = require('../middleware/authMiddleware')
const menuController = require('../controllers/menuController')
const { body } = require('express-validator')
const { handleValidation } = require('../middleware/validationMiddleware')

router.get('/', menuController.listMenu)
router.get('/:id', menuController.getMenuItem)

router.post('/', protect, [
	body('name').notEmpty().withMessage('Name is required'),
	body('price').isNumeric().withMessage('Price must be a number')
], handleValidation, menuController.createMenuItem)

router.put('/:id', protect, [
	body('price').optional().isNumeric().withMessage('Price must be a number')
], handleValidation, menuController.updateMenuItem)

router.delete('/:id', protect, menuController.deleteMenuItem)

module.exports = router
