const { PrismaClient } = require('@prisma/client');

// Lazy-loaded Prisma client instance
let prisma;

function getPrismaClient() {
  if (!prisma) {
    prisma = new PrismaClient();
  }
  return prisma;
}

module.exports = getPrismaClient;