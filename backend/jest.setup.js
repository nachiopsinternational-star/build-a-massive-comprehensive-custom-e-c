require('dotenv').config();

module.exports = async () => {
  // Your Prisma client initialization code here
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  await prisma.$connect();
  global.prisma = prisma;
};
