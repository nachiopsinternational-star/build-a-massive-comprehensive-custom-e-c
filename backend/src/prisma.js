const { PrismaClient } = require('@prisma/client');

const prisma = new Proxy({}, {
  get(target, prop) {
    if (!global.prisma) {
      global.prisma = new PrismaClient();
    }
    return global.prisma[prop];
  }
});

module.exports = prisma;