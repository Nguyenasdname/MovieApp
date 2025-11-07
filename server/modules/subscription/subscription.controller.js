const User = require('../user/user.model')
const Movie_Package = require('../movie_package/movie_package.model')
const Subscription = require('./subscription.model')

exports.buyPackage = async (req, res) => {
    const { movie_packageId } = req.body

    const userId = req.user.id

    try {
        const user = await User.findById(userId)
        const pkg = await Movie_Package.findById(movie_packageId)

        const now = new Date()
        let sub = await Subscription.findOne({ userId })

        if (sub && sub.expiresAt > now) {
            sub.expiresAt = new Date(sub.expiresAt.getTime() + pkg.durations * 86400000)
            sub.movie_packageId = movie_packageId
        } else if (sub) {
            sub.expiresAt = new Date(now.getTime() + pkg.durations * 86400000)
            sub.movie_packageId = movie_packageId
        } else {
            sub = new Subscription({
                userId,
                movie_packageId,
                expiresAt: new Date(now.getTime() + pkg.durations * 86400000)
            })
        }

        await sub.save()
        res.json({
            message: 'Successfuly',
            subscription: sub
        })
    } catch (err) {
        console.error(err)
    }
}

exports.getSubscrpition = async (req, res) => {
    const userId = req.user.id

    try {
        const sub = await Subscription.findOne({ userId }).populate('movie_packageId')
        if (!sub) return res.status(404).json({
            message: 'Not Active',
            isActive: false
        })

        const now = new Date()
        const isActive = sub.expiresAt > now

        res.json({
            package: sub.movie_packageId.packageName,
            expiresAt: sub.expiresAt,
            isActive: isActive,
        })
    } catch (err) {
        console.error(err)
    }
}