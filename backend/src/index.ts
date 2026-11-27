import { Hono } from 'hono'
import { pasangMiddleware } from './middlewares/appMiddleware'
import pendaftaranRoute from './routes/pendaftaranRoute'

const app = new Hono()

pasangMiddleware(app)
app.route('/', pendaftaranRoute)

export default app