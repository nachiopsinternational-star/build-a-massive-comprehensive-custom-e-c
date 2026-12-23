const express = require('express');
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

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});