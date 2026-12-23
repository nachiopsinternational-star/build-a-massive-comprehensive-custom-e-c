const request = require('supertest');
const app = require('../server');

describe('Wishlist API', () => {
  it('GET /api/wishlist should return wishlist items', async () => {
    const res = await request(app).get('/api/wishlist');
    expect(res.status).toBe(200);
  });

  it('POST /api/wishlist should add an item to wishlist', async () => {
    const res = await request(app)
      .post('/api/wishlist')
      .send({ bookId: 1 });
    expect(res.status).toBe(201);
  });
});
