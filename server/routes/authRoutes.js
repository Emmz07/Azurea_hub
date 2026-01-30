const express = require('express')
const router = express.Router()
const { login } = require('../controllers/authController')
const { body } = require('express-validator')
const { handleValidation } = require('../middleware/validationMiddleware')

// POST /api/auth/login
router.post('/login', [
	body('email').isEmail().withMessage('Valid email required'),
	body('password').isLength({ min: 6 }).withMessage('Password required'),
], handleValidation, login)

module.exports = router
