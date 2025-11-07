const mongoose = require('mongoose')

const subscriptionSchema = mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    movie_packageId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie_Package' },
    expiresAt: Date,
    createAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Subscription', subscriptionSchema)