const dotenv = require('dotenv');

// Load environment variables from .env.test first, then .env
dotenv.config({ path: '.env.test' });
dotenv.config({ path: '.env' });

// Set fallbacks for required environment variables
process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/test_db';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
process.env.STRIPE_PUBLIC_KEY = process.env.STRIPE_PUBLIC_KEY || 'pk_test_test';
process.env.STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || 'sk_test_test';

// Force NODE_ENV to 'test'
process.env.NODE_ENV = 'test';
