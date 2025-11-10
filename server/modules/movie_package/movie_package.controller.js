const Movie_Package = require('./movie_package.model')

exports.getAllPackage = async (req, res) => {
    try {
        const moviePackages = await Movie_Package.find()
        res.json(moviePackages)
    } catch (err) {
        console.error(err)
    }
}

exports.getPackageById = async (req, res) => {
    try {
        const { packageId } = req.params
        const movie_package = await Movie_Package.findById(packageId)
        res.json(movie_package)
    } catch (err) {
        console.error(err)
    }
}