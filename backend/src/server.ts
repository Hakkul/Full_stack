import { Hono } from 'hono'
import { pasangMiddleware } from './middlewares/appMiddleware'
import pendaftaranRoute from './modules/pendaftaran/pendaftaranRoute'
import pengirimanApp from './modules/pengiriman/pengirimanRoute'

const app = new Hono()

// app.use('*', pasangMiddleware)
pasangMiddleware(app)

app.get('/', (info) => {
    return info.text('API Server aktiv')
})

app.route('/pendaftaran', pendaftaranRoute)
app.route('/pengiriman', pengirimanApp)

export default app