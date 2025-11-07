const Payment = require('./payment.controller')
const router = require('express').Router()

router.post('/', Payment.makeAPayment)

module.exports = router