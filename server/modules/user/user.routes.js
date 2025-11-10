const express = require('express')
const router = express.Router()
const userController = require('./user.controller')
const { tokenProvider, allowRoles } = require('../../middlewares/authMiddleware')

router.get('/profile', tokenProvider, userController.getUserProfile)
router.get('/allUser', tokenProvider, userController.getAllUser)
router.patch('/:userId/ban', tokenProvider, allowRoles('admin'), userController.banUser)
router.patch('/:userId/unBan', tokenProvider, allowRoles('admin'), userController.unBanUser)
router.patch('/:userId/update-role', tokenProvider, allowRoles('admin'), userController.updateRole)

module.exports = router