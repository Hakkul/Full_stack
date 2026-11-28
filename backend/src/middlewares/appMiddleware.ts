// import { Hono } from 'hono'
// import { cors } from 'hono/cors'
// import { logger } from 'hono/logger'
// import { prettyJSON } from 'hono/pretty-json'

// export const pasangMiddleware = (app: Hono) => {
//   app.use('*', cors({
//     origin: ['http://localhost:5173', 'https://yudharta.ac.id'],
//     allowMethods: ['GET', 'POST', 'PUT', 'DELETE'],
//     allowHeaders: ['Content-Type', 'Authorization']
//   }))
//   app.use('*', logger())
//   app.use('*', prettyJSON())
// }
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { logger } from 'hono/logger'
import { prettyJSON } from 'hono/pretty-json'

export const pasangMiddleware = (app: Hono) => {
  app.use('*', cors({
    origin: ['http://localhost:5173', 'https://yudharta.ac.id'],
    allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowHeaders: ['Content-Type', 'Authorization']
  }))
  app.use('*', logger())
  app.use('*', prettyJSON())
}