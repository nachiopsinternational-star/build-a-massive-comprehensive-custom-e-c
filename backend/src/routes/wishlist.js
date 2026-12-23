const express = require('express');
const router = express.Router();
const prisma = require('../prisma');

// Get wishlist for a user
router.get('/:userId', async (req, res) => {
  try {
    const wishlist = await prisma.wishlist.findUnique({
      where: { userId: parseInt(req.params.userId) },
      include: { items: true },
    });
    res.json(wishlist);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add item to wishlist
router.post('/:userId', async (req, res) => {
  try {
    const wishlist = await prisma.wishlist.upsert({
      where: { userId: parseInt(req.params.userId) },
      update: {
        items: {
          create: req.body,
        },
      },
      create: {
        userId: parseInt(req.params.userId),
        items: {
          create: req.body,
        },
      },
      include: { items: true },
    });
    res.status(201).json(wishlist);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove item from wishlist
router.delete('/:userId/:itemId', async (req, res) => {
  try {
    await prisma.wishlistItem.delete({
      where: { id: parseInt(req.params.itemId) },
    });
    res.status(204).end();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;