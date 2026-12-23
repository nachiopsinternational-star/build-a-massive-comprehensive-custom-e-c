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

describe('Reviews API', () => {
  it('should fetch all reviews', async () => {
    const res = await request(app).get('/api/reviews');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toBeInstanceOf(Array);
  });
});