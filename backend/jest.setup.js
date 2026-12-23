require('dotenv').config({ path: '.env.test' });
require('dotenv').config({ path: '.env' });

process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://test:test@localhost:5432/test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
process.env.STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || 'sk_test_test';
process.env.STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || 'whsec_test';
process.env.NODE_ENV = 'test';

jest.setTimeout(30000);

beforeAll(async () => {
  // Additional setup if needed
});

afterAll(async () => {
  // Additional teardown if needed
});