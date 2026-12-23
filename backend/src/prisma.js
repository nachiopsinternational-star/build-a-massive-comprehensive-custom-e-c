require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

require('dotenv').config();
let prisma;

function getPrismaClient() {
  if (!prisma) {
    prisma = new PrismaClient();
  }
  return prisma;
}

module.exports = getPrismaClient();

module.exports = prisma;