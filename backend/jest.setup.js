require('dotenv').config({ path: '.env.test' });
require('dotenv').config({ path: '.env' });

// Set default environment variables if not provided
process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/bookstore_test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
process.env.STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || 'sk_test_default';
process.env.STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || 'whsec_test_default';
process.env.NODE_ENV = 'test';

// Set global Jest timeouts
jest.setTimeout(30000);

// Clean up after tests
afterAll(async () => {
  // Add any cleanup logic here if needed
});
