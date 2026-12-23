const express = require('express');
const router = express.Router();
const adminMiddleware = require('../middleware/admin');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Protect all admin routes
router.use(adminMiddleware);

// GET /api/admin/books - List all books
router.get('/books', async (req, res) => {
  try {
    const books = await prisma.book.findMany({
      include: { reviews: true }
    });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch books' });
  }
});

// POST /api/admin/books - Create a new book
router.post('/books', async (req, res) => {
  try {
    const { title, author, description, price, stock, genre, coverImage } = req.body;
    const book = await prisma.book.create({
      data: {
        title,
        author,
        description,
        price: new Decimal(price),
        stock,
        genre,
        coverImage
      }
    });
    res.status(201).json(book);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create book' });
  }
});

// PUT /api/admin/books/:id - Update a book
router.put('/books/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, description, price, stock, genre, coverImage } = req.body;
    const book = await prisma.book.update({
      where: { id: parseInt(id) },
      data: {
        title,
        author,
        description,
        price: price ? new Decimal(price) : undefined,
        stock,
        genre,
        coverImage
      }
    });
    res.json(book);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update book' });
  }
});

// DELETE /api/admin/books/:id - Delete a book
router.delete('/books/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.book.delete({
      where: { id: parseInt(id) }
    });
    res.json({ message: 'Book deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete book' });
  }
});

// GET /api/admin/orders - List all orders
router.get('/orders', async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: true,
        user: true
      }
    });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// PUT /api/admin/orders/:id/status - Update order status
router.put('/orders/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const order = await prisma.order.update({
      where: { id: parseInt(id) },
      data: { status }
    });
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

module.exports = router;
