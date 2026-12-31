import express from 'express';
import {prisma} from './db/prisma.js';

const app = express();

app.get('/api/health', async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return res.status(200).send('it works! DB connected');
  } catch {
    return res.status(503).send('DB error');
  }
});
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`listening on http://localhost:${PORT}`)
})
