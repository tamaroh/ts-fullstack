import { Hono } from 'hono'
import { serveStatic } from '@hono/node-server/serve-static'

const app = new Hono()

app.get('/api/health', (c) => {
  return c.text('ok',200)
})

app.use("/*", serveStatic({root: './front/dist'}))

export default app
