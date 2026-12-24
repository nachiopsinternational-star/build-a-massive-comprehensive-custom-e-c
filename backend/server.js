const express = require('express');
const path = require('path');
const fs = require('fs');
const config = require('./src/config');

module.exports = config;

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api/auth', require('./src/routes/auth'));
app.use('/api/books', require('./src/routes/books'));
app.use('/api/cart', require('./src/routes/cart'));
app.use('/api/checkout', require('./src/routes/checkout'));
app.use('/api/reviews', require('./src/routes/reviews'));
app.use('/api/wishlist', require('./src/routes/wishlist'));
app.use('/api/admin', require('./src/routes/admin'));

// Serve the built React frontend when it exists.
const buildDir = path.join(__dirname, '..', 'frontend', 'build');
if (fs.existsSync(buildDir)) {
  app.use(express.static(buildDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(buildDir, 'index.html'));
  });
}

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});