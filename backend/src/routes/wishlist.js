const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get wishlist items for a user
router.get('/:userId', async (req, res) => {
  try {
    const wishlistItems = await prisma.wishlistItem.findMany({
      where: { userId: parseInt(req.params.userId) },
      include: { book: true },
    });
    res.json(wishlistItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add an item to the wishlist
router.post('/:userId', async (req, res) => {
  try {
    const wishlistItem = await prisma.wishlistItem.create({
      data: {
        userId: parseInt(req.params.userId),
        bookId: req.body.bookId,
      },
    });
    res.status(201).json(wishlistItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a wishlist item
router.delete('/:userId/:itemId', async (req, res) => {
  try {
    await prisma.wishlistItem.delete({
      where: { id: parseInt(req.params.itemId) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;