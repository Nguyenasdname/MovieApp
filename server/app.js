const express = require('express')
const connectDB = require('./configs/database')
const env = require('./configs/config.env')
const cors = require('cors')

const userRouter = require('./modules/user/user.routes')
const authRouter = require('./modules/auth/auth.routes')
const metricsRouter = require('./modules/metrics/metrics.routes')
const subscriptionRouter = require('./modules/subscription/subscription.routes')
const movie_packageRouter = require('./modules/movie_package/movie_package.routes')
const paymentRouter = require('./modules/payment/payment.routes')

connectDB()

const app = express()
app.use(express.json())

app.use(cors({
    origin: '*', // hoặc dùng regex nếu cần nhiều IP
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}))

app.use('/users', userRouter)
app.use('/auth', authRouter)
app.use('/metrics', metricsRouter)
app.use('/subscription', subscriptionRouter)
app.use('/movie_package', movie_packageRouter)
app.use('/payment', paymentRouter)

const PORT = env.port || 3000
app.listen(PORT, () => console.log(`Server is running on port: ${PORT}`))