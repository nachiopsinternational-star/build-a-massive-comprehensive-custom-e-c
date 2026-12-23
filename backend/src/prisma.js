/**
 * Prisma client singleton with lazy initialization.
 *
 * The PrismaClient is NOT instantiated at module load time. This is important
 * because environment variables (e.g. DATABASE_URL) may not be available yet
 * when this module is first required - for example during Jest test runs where
 * `jest.setup.js` loads dotenv via `setupFilesAfterEnv`.
 *
 * Usage stays identical to a normal singleton export:
 *   const prisma = require('../prisma');
 *   await prisma.book.findMany();
 *
 * A Proxy defers instantiation until the first property access, and the
 * `getPrisma()` helper is also exported for explicit access / teardown.
 */

const { PrismaClient } = require('@prisma/client');

let prismaInstance = null;

/**
 * Lazily create (and memoize) the shared PrismaClient instance.
 * @returns {PrismaClient}
 */
function getPrisma() {
  if (!prismaInstance) {
    if (!process.env.DATABASE_URL) {
      // Fail loudly but only when actually used, never at import time.
      // eslint-disable-next-line no-console
      console.warn(
        '[prisma] DATABASE_URL is not set - queries will fail until it is provided.'
      );
    }
    prismaInstance = new PrismaClient();
  }
  return prismaInstance;
}

/**
 * Close the underlying connection (useful in tests and graceful shutdown).
 * @returns {Promise<void>}
 */
async function disconnectPrisma() {
  if (prismaInstance) {
    await prismaInstance.$disconnect();
    prismaInstance = null;
  }
}

const prisma = new Proxy(
  {},
  {
    get(_target, prop) {
      if (prop === 'getPrisma') return getPrisma;
      if (prop === 'disconnect') return disconnectPrisma;
      if (prop === 'then') return undefined; // avoid being treated as a thenable
      const value = getPrisma()[prop];
      return typeof value === 'function' ? value.bind(getPrisma()) : value;
    },
    has(_target, prop) {
      return prop in getPrisma();
    },
  }
);

module.exports = prisma;
module.exports.getPrisma = getPrisma;
module.exports.disconnectPrisma = disconnectPrisma;
module.exports.default = prisma;
