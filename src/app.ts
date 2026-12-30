import { Hono } from 'hono'
import { serveStatic } from '@hono/node-server/serve-static'
import checkHealth from './repository.js'

const app = new Hono()

app.get('/api/health', async (c) => {
  const isDbConnected =  await checkHealth();
  if (isDbConnected) {
    return c.json({api: true, dbConnected: true})
  } else {
    return c.json({api: true, dbconnected: false});
  }
  
})

app.use("/*", serveStatic({root: './front/dist'}))

export default app
