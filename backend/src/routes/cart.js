const express = require('express');
const router = express.Router();
const prisma = require('../prisma');

// Get all cart items for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const cartItems = await prisma.cart.findMany({
      where: { userId: parseInt(req.params.userId) },
    });
    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add a book to the cart
router.post('/', async (req, res) => {
  try {
    const cartItem = await prisma.cart.create({
      data: req.body,
    });
    res.status(201).json(cartItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update a cart item by ID
router.put('/:id', async (req, res) => {
  try {
    const cartItem = await prisma.cart.update({
      where: { id: parseInt(req.params.id) },
      data: req.body,
    });
    res.json(cartItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a cart item by ID
router.delete('/:id', async (req, res) => {
  try {
    await prisma.cart.delete({
      where: { id: parseInt(req.params.id) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;