const { PrismaClient } = require('@prisma/client');
const config = require('../src/config');
const prisma = new PrismaClient();

describe('Sanity Test', () => {
  it('should connect to the database', async () => {
    await expect(prisma.$connect()).resolves.not.toThrow();
  });
});