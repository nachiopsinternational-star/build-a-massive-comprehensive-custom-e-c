require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

describe('Sanity Test', () => {
  it('should load environment variables and initialize Prisma client', async () => {
    expect(process.env.DATABASE_URL).toBeDefined();
    const prisma = new PrismaClient();
    await prisma.$connect();
    await prisma.$disconnect();
  });
});
