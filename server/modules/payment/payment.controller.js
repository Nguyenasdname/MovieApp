const Payment = require('./payment.model')

exports.makeAPayment = async (req, res) => {
    try {
        const userId = req.user.id
        console.log(userId)
        if (!userId) return res.json({ message: `Not Found` })
        const { amount } = req.body

        const newPayment = new Payment({
            userId,
            paymentAmount: amount,
            paymentMethod: 'Qr Code',
        })

        await newPayment.save()
        res.json({
            message: `Successful!`,
            payment: newPayment
        })
    } catch (err) {
        console.error(err)
    }
}

exports.getAllPaymentRevenue = async (req, res) => {
    try {
        const payments = await Payment.find()
        res.json(payments)
    } catch (err) {
        console.error(err)
    }
}