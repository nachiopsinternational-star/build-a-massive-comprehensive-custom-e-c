// backend/src/prisma.js
//
// Lazy Prisma client initialization.
//
// The Prisma client must NOT be instantiated at module load time: during tests
// (and before dotenv has run) `DATABASE_URL` is undefined, which makes
// `new PrismaClient()` throw while the module is still being evaluated.
//
// Instead we expose a Proxy that defers client creation until the first real
// property access, which happens after `jest.setup.js` (or `server.js`) has
// loaded the environment variables.

const { PrismaClient } = require('@prisma/client');

let prismaClient = null;

/**
 * Create (once) and return the shared PrismaClient instance.
 * @returns {PrismaClient}
 */
function getPrisma() {
  if (!prismaClient) {
    prismaClient = new PrismaClient({
      log:
        process.env.NODE_ENV === 'test'
          ? ['error']
          : ['warn', 'error'],
    });
  }
  return prismaClient;
}

/**
 * Disconnect the shared client (no-op if it was never created).
 * @returns {Promise<void>}
 */
function disconnectPrisma() {
  if (!prismaClient) {
    return Promise.resolve();
  }
  const client = prismaClient;
  prismaClient = null;
  return client.$disconnect().catch(() => undefined);
}

const prismaProxy = new Proxy(
  {},
  {
    get(_target, prop) {
      // Explicit helpers
      if (prop === 'getPrisma') return getPrisma;
      if (prop === 'disconnectPrisma') return disconnectPrisma;
      if (prop === '__esModule') return false;

      // Support `const { prisma } = require('../prisma')` and ESM interop.
      if (prop === 'prisma' || prop === 'default') return prismaProxy;

      // Never try to resolve symbols or Object internals through Prisma.
      if (typeof prop === 'symbol') return undefined;
      if (
        prop === 'then' ||
        prop === 'catch' ||
        prop === 'finally' ||
        prop === 'inspect' ||
        prop === 'constructor' ||
        prop === 'prototype'
      ) {
        return undefined;
      }

      const client = getPrisma();
      const value = client[prop];
      return typeof value === 'function' ? value.bind(client) : value;
    },

    has(_target, prop) {
      if (prop === 'getPrisma' || prop === 'disconnectPrisma') return true;
      return prop in getPrisma();
    },
  }
);

module.exports = prismaProxy;
module.exports.getPrisma = getPrisma;
module.exports.disconnectPrisma = disconnectPrisma;
