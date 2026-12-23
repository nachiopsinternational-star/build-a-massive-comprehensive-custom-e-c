/**
 * Babel configuration used by Jest (babel-jest) to transform the backend
 * source and tests. Keeping it explicit guarantees `jest` can parse the code
 * regardless of the Node version used in CI.
 */
module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        targets: { node: 'current' },
      },
    ],
  ],
};
