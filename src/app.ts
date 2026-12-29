import { Hono } from 'hono'

const app = new Hono()

app.get('/api/health', (c) => {
  return c.text('ok',200)
})

export default app
