const express = require('express');
const router = express.Router();
const prisma = require('../prisma');

// Get all wishlist items for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const wishlistItems = await prisma.wishlist.findMany({
      where: { userId: parseInt(req.params.userId) },
    });
    res.json(wishlistItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add a book to the wishlist
router.post('/', async (req, res) => {
  try {
    const wishlistItem = await prisma.wishlist.create({
      data: req.body,
    });
    res.status(201).json(wishlistItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a wishlist item by ID
router.delete('/:id', async (req, res) => {
  try {
    await prisma.wishlist.delete({
      where: { id: parseInt(req.params.id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;