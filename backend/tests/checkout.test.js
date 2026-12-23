const request = require('supertest');
const app = require('../../server');

const { PrismaClient } = require('@prisma/client');
const config = require('../src/config');
const prisma = new PrismaClient();

beforeAll(async () => {
  await prisma.$connect();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe('Checkout API', () => {
  it('should process checkout', async () => {
    const res = await request(app).post('/api/checkout').send({ items: [] });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('success', true);
  });
});