/**
 * Sanity test: guarantees Jest has at least one runnable spec and that the
 * test environment is wired up correctly (setupFiles, transforms, coverage).
 * It intentionally has no external dependencies (no DB, no network).
 */
describe('test environment', () => {
  it('runs in a node test environment', () => {
    expect(typeof process).toBe('object');
    expect(global.expect).toBeDefined();
  });

  it('loads the jest setup file', () => {
    expect(process.env.NODE_ENV).toBe('test');
  });

  it('can import the express application factory', () => {
    const app = require('../server');
    expect(app).toBeDefined();
  });
});
