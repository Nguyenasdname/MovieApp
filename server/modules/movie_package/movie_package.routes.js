const Movie_Package = require('./movie_package.controller')
const router = require('express').Router()

router.get('/', Movie_Package.getAllPackage)

module.exports = router