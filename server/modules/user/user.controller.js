const userService = require('./user.service')
const User = require('./user.model')

exports.getAllUser = async (req, res) => {
    const users = await userService.getAllUser()
    res.json(users)
}

exports.getUserProfile = async (req, res) => {
    try {
        const userId = req.user.id
        const user = await userService.getUserProfile(userId)

        if (!user) {
            return res.status(404).json({ message: `User Not Found` })
        }

        res.json(user)
    } catch (err) {

    }
}

exports.banUser = async (req, res) => {
    const { userId } = req.params
    try {
        const user = await User.findById(userId)
        user.userStatus = 'Banned'
        await user.save()
        res.json(user)
    } catch (err) {
        console.error(err)
    }
}

exports.unBanUser = async (req, res) => {
    const { userId } = req.params
    try {
        const user = await User.findById(userId)
        user.userStatus = 'Active'
        await user.save()
        res.json(user)
    } catch (err) {
        console.error(err)
    }
}

exports.updateRole = async (req, res) => {
    const { userId } = req.params
    const { role } = req.body
    try {
        const user = await User.findById(userId)
        user.userRole = role
        await user.save()
        res.json(user)
    } catch (err) {
        console.error(err)
    }
}