require('dotenv').config();

// Load environment variables before tests run
const { PrismaClient } = require('@prisma/client');

// Initialize Prisma client
const prisma = new PrismaClient();

// Export Prisma client for use in tests
module.exports = { prisma };
