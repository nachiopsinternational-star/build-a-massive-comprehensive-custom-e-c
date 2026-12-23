require('dotenv').config();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = async () => {
  await prisma.$connect();
};

const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = async () => {
  await prisma.$connect();
};


// Initialize Prisma client after environment variables are loaded
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

module.exports = async () => {
  // Any setup code that needs to run before tests
  global.prisma = prisma;
};
