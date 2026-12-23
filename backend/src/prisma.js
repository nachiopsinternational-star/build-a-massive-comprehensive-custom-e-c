/**
 * Lazy Prisma client accessor.
 *
 * The Prisma client reads `process.env.DATABASE_URL` (and other env-driven
 * configuration) the moment it is instantiated. Importing it at module load
 * time therefore breaks in any context where environment variables are not
 * yet populated (Jest, CI, early bootstrap, etc.).
 *
 * This module keeps a single memoised instance but only constructs it the
 * first time `getPrisma()` is actually called, which guarantees the client is
 * created *after* `jest.setup.js` (or the app bootstrap) has loaded the env.
 */

let prisma = null;

/**
 * Returns the shared Prisma client, creating it on first access.
 * @returns {import('@prisma/client').PrismaClient}
 */
function getPrisma() {
  if (!prisma) {
    // Required lazily so nothing touches @prisma/client until this call.
    // eslint-disable-next-line global-require
    const { PrismaClient } = require('@prisma/client');
    prisma = new PrismaClient({
      log: process.env.PRISMA_LOG === 'true' ? ['query', 'warn', 'error'] : ['warn', 'error'],
    });
  }
  return prisma;
}

/**
 * Proxy so existing `import prisma from '../src/prisma'` style usage keeps
 * working while still deferring instantiation until a property is accessed.
 */
module.exports = new Proxy(
  {},
  {
    get(_target, prop) {
      if (prop === '__esModule') return false;
      if (prop === 'default') return module.exports;
      if (prop === 'getPrisma') return getPrisma;
      if (prop === 'isInitialized') return Boolean(prisma);
      if (prop === 'then') return undefined; // keep it non-thenable
      const instance = getPrisma();
      const value = instance[prop];
      return typeof value === 'function' ? value.bind(instance) : value;
    },
    has(_target, prop) {
      return prop in getPrisma();
    },
  }
);

module.exports.getPrisma = getPrisma;

/**
 * Test helper: drop the memoised instance so the next `getPrisma()` call
 * builds a fresh client with the current environment.
 */
module.exports.resetPrisma = function resetPrisma() {
  prisma = null;
};
