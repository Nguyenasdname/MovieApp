const Movie_Package = require('./movie_package.model')

exports.getAllPackage = async (req, res) => {
    try {
        const moviePackages = await Movie_Package.find()
        res.json(moviePackages)
    } catch (err) {
        console.error(err)
    }
}