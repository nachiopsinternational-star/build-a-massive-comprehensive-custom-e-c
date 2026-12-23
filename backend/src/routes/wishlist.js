const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { protect } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/wishlist - Get user's wishlist
router.get('/', protect, async (req, res) => {
  try {
    const wishlistItems = await prisma.wishlistItem.findMany({
      where: {
        userId: req.user.id,
        type: 'wishlist'
      },
      include: {
        book: true
      }
    });

    res.json(wishlistItems);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch wishlist' });
  }
});

// POST /api/wishlist/items - Add item to wishlist
router.post('/items', protect, async (req, res) => {
  try {
    const { bookId } = req.body;

    const book = await prisma.book.findUnique({
      where: { id: parseInt(bookId) }
    });

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const existingItem = await prisma.wishlistItem.findFirst({
      where: {
        userId: req.user.id,
        bookId: parseInt(bookId),
        type: 'wishlist'
      }
    });

    if (existingItem) {
      return res.status(400).json({ error: 'Book already in wishlist' });
    }

    const newItem = await prisma.wishlistItem.create({
      data: {
        userId: req.user.id,
        bookId: parseInt(bookId),
        quantity: 1,
        type: 'wishlist'
      }
    });

    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add item to wishlist' });
  }
});

// DELETE /api/wishlist/items/:id - Remove item from wishlist
router.delete('/items/:id', protect, async (req, res) => {
  try {
    const item = await prisma.wishlistItem.findFirst({
      where: {
        id: parseInt(req.params.id),
        userId: req.user.id,
        type: 'wishlist'
      }
    });

    if (!item) {
      return res.status(404).json({ error: 'Wishlist item not found' });
    }

    await prisma.wishlistItem.delete({
      where: { id: item.id }
    });

    res.json({ message: 'Item removed from wishlist' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove item from wishlist' });
  }
});

module.exports = router;