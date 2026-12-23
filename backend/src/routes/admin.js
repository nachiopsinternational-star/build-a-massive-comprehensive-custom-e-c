const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// @route   POST api/admin/books
// @desc    Add a new book
// @access  Private (Admin only)
router.post('/books', auth, admin, async (req, res) => {
  const { title, author, description, price, stock } = req.body;

  try {
    const book = await prisma.book.create({
      data: {
        title,
        author,
        description,
        price,
        stock
      }
    });

    res.json(book);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT api/admin/books/:id
// @desc    Update a book
// @access  Private (Admin only)
router.put('/books/:id', auth, admin, async (req, res) => {
  const { title, author, description, price, stock } = req.body;

  try {
    const book = await prisma.book.update({
      where: { id: parseInt(req.params.id) },
      data: {
        title,
        author,
        description,
        price,
        stock
      }
    });

    res.json(book);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE api/admin/books/:id
// @desc    Delete a book
// @access  Private (Admin only)
router.delete('/books/:id', auth, admin, async (req, res) => {
  try {
    await prisma.book.delete({
      where: { id: parseInt(req.params.id) }
    });

    res.json({ msg: 'Book removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;