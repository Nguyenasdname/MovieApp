const Payment = require('./payment.model')

exports.makeAPayment = async (req, res) => {
    try {
        const userId = req.user.id
        const { subscriptionId, amount } = req.body

        const newPayment = new Payment({
            userId,
            subscriptionId,
            paymentAmount: amount,
            paymentMethod: 'Qr Code',
        })

        await newPayment.save()
        res.json({
            message: `Successful!`,
            payment: newPayment
        })
    } catch (err) {

    }
}