const mongoose = require('mongoose')

const movie_packageSchema = mongoose.Schema({
    packageName: String,
    durations: Number,
    price: Number,
    benefits: String,
    packageImg: String,
    createAt: { type: Date, default: Date.now }
})

module.exports = mongoose.model('Movie_Package', movie_packageSchema)
