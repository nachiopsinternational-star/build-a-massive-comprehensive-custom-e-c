const request = require('supertest');
const app = require('../server');

describe('Checkout API', () => {
  it('POST /api/checkout should create a checkout session', async () => {
    const res = await request(app)
      .post('/api/checkout')
      .send({ items: [{ bookId: 1, quantity: 1 }] });
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('url');
  });
});
