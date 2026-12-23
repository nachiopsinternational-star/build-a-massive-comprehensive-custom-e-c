const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get cart items for a user
router.get('/:userId', async (req, res) => {
  try {
    const cartItems = await prisma.cartItem.findMany({
      where: { userId: parseInt(req.params.userId) },
      include: { book: true },
    });
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add an item to the cart
router.post('/:userId', async (req, res) => {
  try {
    const cartItem = await prisma.cartItem.create({
      data: {
        userId: parseInt(req.params.userId),
        bookId: req.body.bookId,
        quantity: req.body.quantity,
      },
    });
    res.status(201).json(cartItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update a cart item
router.put('/:userId/:itemId', async (req, res) => {
  try {
    const cartItem = await prisma.cartItem.update({
      where: { id: parseInt(req.params.itemId) },
      data: { quantity: req.body.quantity },
    });
    res.json(cartItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a cart item
router.delete('/:userId/:itemId', async (req, res) => {
  try {
    await prisma.cartItem.delete({
      where: { id: parseInt(req.params.itemId) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;