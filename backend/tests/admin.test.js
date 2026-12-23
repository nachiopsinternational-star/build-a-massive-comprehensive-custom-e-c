const request = require('supertest');
const app = require('../server');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-key';

const adminToken = jwt.sign({ id: 1, email: 'admin@test.com', role: 'admin' }, JWT_SECRET, { expiresIn: '1h' });
const userToken = jwt.sign({ id: 2, email: 'user@test.com', role: 'user' }, JWT_SECRET, { expiresIn: '1h' });

describe('Admin Routes', () => {
  describe('GET /api/admin/books', () => {
    it('should return 401 without token', async () => {
      const res = await request(app).get('/api/admin/books');
      expect(res.status).toBe(401);
    });

    it('should return 403 for non-admin user', async () => {
      const res = await request(app)
        .get('/api/admin/books')
        .set('Authorization', `Bearer ${userToken}`);
      expect(res.status).toBe(403);
    });

    it('should return books for admin', async () => {
      const res = await request(app)
        .get('/api/admin/books')
        .set('Authorization', `Bearer ${adminToken}`);
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body)).toBe(true);
    });
  });

  describe('POST /api/admin/books', () => {
    it('should create a new book', async () => {
      const newBook = {
        title: 'Test Book',
        author: 'Test Author',
        description: 'A test book',
        price: 19.99,
        stock: 10,
        genre: 'Fiction',
        coverImage: 'http://example.com/cover.jpg'
      };
      const res = await request(app)
        .post('/api/admin/books')
        .set('Authorization', `Bearer ${adminToken}`)
        .send(newBook);
      expect(res.status).toBe(201);
      expect(res.body.title).toBe('Test Book');
    });
  });

  describe('PUT /api/admin/orders/:id/status', () => {
    it('should update order status', async () => {
      const res = await request(app)
        .put('/api/admin/orders/1/status')
        .set('Authorization', `Bearer ${adminToken}`)
        .send({ status: 'shipped' });
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('shipped');
    });
  });
});
