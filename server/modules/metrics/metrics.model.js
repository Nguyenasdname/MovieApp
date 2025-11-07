const mongoose = require('mongoose')

const metricsSchema = mongoose.Schema({
    searchTerm: String,
    movieId: String,
    count: Number,
    poster_url: String,
    title: String
})

module.exports = mongoose.model('Metrics', metricsSchema)