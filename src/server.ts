import express from 'express';
import { prisma } from './db/prisma.js';
import { fileURLToPath } from 'node:url';

const app = express();
app.use(express.json());

const frontDist = fileURLToPath(
  new URL('../front/dist/', import.meta.url)
);

app.get('/api/item', async (req, res) => {
  const result = await prisma.item.findMany();
  return res.json(result);
});

app.post('/api/item', async (req, res) => {
  const body: unknown = req.body;
  if (typeof body === 'object' &&
    body !== null &&
    'name' in body &&
    typeof body.name === 'string') {
    const result = await prisma.item.create({ data: { name: body.name } });
    if (result) return res.status(201).send(result);
    return res.status(500);
  }
})

app.use(express.static(frontDist));

export default app;
