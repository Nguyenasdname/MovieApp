const MetricsController = require('./metrics.controller')
const router = require('express').Router()

router.post('/updateSearchCount', MetricsController.updateSearchCount)
router.get('/trendingMovies', MetricsController.getTrendingMovies)

module.exports = router