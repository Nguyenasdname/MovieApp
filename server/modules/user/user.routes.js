const express = require('express')
const router = express.Router()
const userController = require('./user.controller')
const { tokenProvider, allowRoles } = require('../../middlewares/authMiddleware')

router.get('/profile', tokenProvider, userController.getUserProfile)
router.get('/allUser', tokenProvider, userController.getAllUser)

module.exports = router