const SubscriptionController = require('./subscription.controller')
const authMiddleware = require('../../middlewares/authMiddleware')
const router = require('express').Router()

router.get('/', authMiddleware.tokenProvider, SubscriptionController.getSubscrpition)
router.post('/', authMiddleware.tokenProvider, SubscriptionController.buyPackage)

module.exports = router