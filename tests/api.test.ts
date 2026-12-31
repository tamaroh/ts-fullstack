import { describe, expect, test } from 'vitest';
import app from '../src/server.js';
import express from 'express';
import request from 'supertest'

describe('get items', () => {
  test('it should return item array', async () => {
    const response = await request(app).get("/api/item");
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBeTruthy();
  })
})
