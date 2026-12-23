require('dotenv').config({ path: '.env.test' });
require('dotenv').config({ path: '.env' });

// Set fallbacks for required environment variables
process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/test_db';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
process.env.STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || 'sk_test_test';
process.env.STRIPE_WEBHOOK_SECRET = process.env.STRIPE_WEBHOOK_SECRET || 'whsec_test';

// Set NODE_ENV to test
process.env.NODE_ENV = 'test';

// Set global timeouts and cleanup
jest.setTimeout(30000);

// Cleanup after each test
afterEach(async () => {
  // Add any cleanup logic here if needed
});
