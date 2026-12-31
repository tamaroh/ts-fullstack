import { describe, expect, test } from 'vitest';
import app from '../src/server.js';
import request from 'supertest'
import { prisma } from '../src/db/prisma.js';

describe('get items', () => {
  test('it should return item array', async () => {
    const response = await request(app).get("/api/item");
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBeTruthy();
  })
})
describe('add item', () => {
  test('it can add an item', async () => {
    const res = await request(app).post("/api/item").send({ name: "new item" }).set('Accept', 'application/json')
    expect(res.status).toBe(201);
    expect(res.body.name).toBe("new item")
    await prisma.item.delete({ where: { name: 'new item' } });
  })
})
