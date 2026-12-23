require('dotenv').config({ path: '.env' });

// Set environment variables for testing
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/test';
process.env.JWT_SECRET = 'test-secret';
process.env.STRIPE_SECRET_KEY = 'sk_test_test';
process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test';

// Configure Jest
jest.setTimeout(30000);

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  throw err;
});

// Handle console errors
console.error = (message) => {
  throw new Error(message);
};
