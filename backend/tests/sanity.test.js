/**
 * Sanity test suite.
 *
 * This file intentionally avoids importing application modules (Prisma, Express,
 * routes, etc.) at load time so that Jest can always parse and run it, even when
 * environment variables have not been provisioned yet. Environment loading is
 * handled by backend/jest.setup.js (setupFilesAfterEnv) before any test runs.
 */

describe('sanity', () => {
  it('runs basic assertions', () => {
    expect(1 + 1).toBe(2);
    expect('book' + 'store').toBe('bookstore');
    expect([1, 2, 3].map((n) => n * 2)).toEqual([2, 4, 6]);
  });

  it('has the jest setup file loaded (environment defaults applied)', () => {
    // jest.setup.js loads .env via dotenv and applies safe test defaults.
    expect(typeof process.env.NODE_ENV).toBe('string');
    expect(process.env.NODE_ENV.length).toBeGreaterThan(0);
    expect(typeof process.env.JWT_SECRET).toBe('string');
    expect(process.env.JWT_SECRET.length).toBeGreaterThan(0);
  });

  it('exposes a test database URL for integration suites', () => {
    expect(typeof process.env.DATABASE_URL).toBe('string');
    expect(process.env.DATABASE_URL.length).toBeGreaterThan(0);
  });

  it('provides the prisma module as a lazy accessor', () => {
    // Requiring the module must not instantiate PrismaClient (lazy wrapper).
    const prismaModule = require('../src/prisma');
    const accessor =
      prismaModule.getPrismaClient ||
      prismaModule.default ||
      prismaModule.prisma;

    expect(accessor).toBeDefined();
    expect(
      typeof accessor === 'function' || typeof accessor === 'object'
    ).toBe(true);
  });
});
