const Metrics = require('./metrics.model')

exports.updateSearchCount = async (req, res) => {
    const { query, movie } = req.body

    if (!query || !movie) return res.json({ message: `Missing field` })

    try {
        const existing = await Metrics.findOne({
            searchTerm: query,
        })

        if (existing) {
            existing.count += 1
            await existing.save()
            return res.status(200).json({
                message: `Update Successful`
            })
        } else {
            const newMetric = new Metrics({
                searchTerm: query,
                movieId: movie.id,
                count: 1,
                title: movie.title,
                poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            })

            await newMetric.save()
            return res.status(200).json({
                message: `Successful`
            })
        }
        console.log('Successful')
    } catch (err) {
        console.error(err)
    }
}

exports.getTrendingMovies = async (req, res) => {
    try {
        const trendingMovies = await Metrics.find({})
            .sort({ count: -1 })
            .limit(5)

        res.status(200).json(trendingMovies)
    } catch (err) {
        console.error(err)
    }
}