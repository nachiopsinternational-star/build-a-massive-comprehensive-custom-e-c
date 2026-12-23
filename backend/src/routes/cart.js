const express = require('express');
const router = express.Router();
const prisma = require('../prisma');

// Get cart for a user
router.get('/:userId', async (req, res) => {
  try {
    const cart = await prisma.cart.findUnique({
      where: { userId: parseInt(req.params.userId) },
      include: { items: true },
    });
    res.json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add item to cart
router.post('/:userId', async (req, res) => {
  try {
    const cart = await prisma.cart.upsert({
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
    res.status(201).json(cart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Remove item from cart
router.delete('/:userId/:itemId', async (req, res) => {
  try {
    await prisma.cartItem.delete({
      where: { id: parseInt(req.params.itemId) },
    });
    res.status(204).end();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;