// Jest setup file.
//
// This file runs BEFORE any test module is imported, which guarantees that
// environment variables are loaded before modules such as `src/prisma.js`
// initialize the Prisma client at import time.
//
// It intentionally avoids reading any environment-dependent values at module
// load time in jest.config.js; all env handling happens here.

const path = require('path');

let dotenv;
try {
  // eslint-disable-next-line global-require
  dotenv = require('dotenv');
} catch (error) {
  dotenv = null;
}

function loadEnvFile(fileName) {
  if (!dotenv) return false;
  const envPath = path.resolve(__dirname, fileName);
  const result = dotenv.config({ path: envPath, override: false });
  return !result.error;
}

// Load test-specific env first, then fall back to the local .env file.
// Existing process.env values always win so CI can override anything.
loadEnvFile('.env.test');
loadEnvFile('.env');

// Safe defaults so tests never crash when no .env file is present.
const defaults = {
  NODE_ENV: 'test',
  DATABASE_URL: 'postgresql://postgres:postgres@localhost:5432/bookstore_test',
  DIRECT_URL: 'postgresql://postgres:postgres@localhost:5432/bookstore_test',
  JWT_SECRET: 'test-jwt-secret',
  JWT_EXPIRES_IN: '1h',
  STRIPE_SECRET_KEY: 'sk_test_placeholder',
  STRIPE_WEBHOOK_SECRET: 'whsec_test_placeholder',
  PORT: '4000',
};

Object.keys(defaults).forEach((key) => {
  if (!process.env[key]) {
    process.env[key] = defaults[key];
  }
});

// Keep test output clean.
process.env.TZ = process.env.TZ || 'UTC';

module.exports = {};
