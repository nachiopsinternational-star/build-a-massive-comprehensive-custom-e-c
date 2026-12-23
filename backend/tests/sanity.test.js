const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

describe('Sanity Test', () => {
  it('should connect to the database', async () => {
    await expect(prisma.$connect()).resolves.not.toThrow();
  });
});