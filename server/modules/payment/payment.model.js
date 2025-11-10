const mongoose = require('mongoose')

const paymentSchema = mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    // subscriptionId: { type: mongoose.Schema.Types.ObjectId, ref: 'Subscription' },
    paymentAmount: Number,
    paymentMethod: String,
    createdAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Payment', paymentSchema)