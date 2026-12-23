const request = require('supertest');
const app = require('../server');

describe('Cart API', () => {
  it('GET /api/cart should return cart items', async () => {
    const res = await request(app).get('/api/cart');
    expect(res.status).toBe(200);
  });

  it('POST /api/cart should add an item to cart', async () => {
    const res = await request(app)
      .post('/api/cart')
      .send({ bookId: 1, quantity: 1 });
    expect(res.status).toBe(201);
  });
});
