require('dotenv').config({ path: '.env.test' });
require('dotenv').config({ path: '.env', override: true });

process.env.NODE_ENV = 'test';

// Safe fallbacks for required env vars
process.env.DATABASE_URL = process.env.DATABASE_URL || 'postgresql://test:test@localhost:5432/test';
process.env.JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
process.env.STRIPE_SECRET_KEY = process.env.STRIPE_SECRET_KEY || 'sk_test_test';
process.env.STRIPE_PUBLISHABLE_KEY = process.env.STRIPE_PUBLISHABLE_KEY || 'pk_test_test';
process.env.PORT = process.env.PORT || '3000';

// Initialize Prisma after env vars are loaded
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const dotenv = require('dotenv');
dotenv.config();

module.exports = async () => {
  // Any async initialization
  await prisma.$connect();
};
