import express from 'express'
import morgan from 'morgan'
import uploadRoutes from './routes/upload.routes.js'

const app = express()

app.use(morgan('dev'))
app.use(express.json())

app.use('/api/uploads', uploadRoutes)

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

export default app