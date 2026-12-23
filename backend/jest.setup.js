require('dotenv').config();

// Initialize Prisma client after environment variables are loaded
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = async () => {
  // Any setup code that needs to run before tests
  global.prisma = prisma;
};
