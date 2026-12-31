import express from 'express';
import {prisma} from './db/prisma.js';
import { fileURLToPath } from 'node:url';
const app = express();
const frontDist = fileURLToPath(
  new URL('../front/dist/', import.meta.url)
);
app.get('/api/item', async (req, res) => {
  const result = await prisma.item.findMany();
  return res.json(result);
});
app.use(express.static(frontDist));

const PORT = Number(process.env.PORT ?? 3000);
app.listen(PORT, () => {
  console.log(`listening on http://localhost:${PORT}`)
})
