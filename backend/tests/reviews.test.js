const request = require('supertest');
const app = require('../server');

describe('Reviews API', () => {
  it('GET /api/books/:id/reviews should return reviews', async () => {
    const res = await request(app).get('/api/books/1/reviews');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('POST /api/books/:id/reviews should create a review', async () => {
    const res = await request(app)
      .post('/api/books/1/reviews')
      .send({ rating: 5, comment: 'Great book!' });
    expect(res.status).toBe(201);
  });
});
