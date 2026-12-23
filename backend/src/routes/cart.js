const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { protect } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/cart - Get user's cart
router.get('/', protect, async (req, res) => {
  try {
    const cartItems = await prisma.wishlistItem.findMany({
      where: {
        userId: req.user.id,
        type: 'cart'
      },
      include: {
        book: true
      }
    });

    const total = cartItems.reduce((sum, item) => sum + item.book.price * item.quantity, 0);

    res.json({
      items: cartItems,
      total
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

// POST /api/cart/items - Add item to cart
router.post('/items', protect, async (req, res) => {
  try {
    const { bookId, quantity = 1 } = req.body;

    const book = await prisma.book.findUnique({
      where: { id: parseInt(bookId) }
    });

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    if (book.stock < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    const existingItem = await prisma.wishlistItem.findFirst({
      where: {
        userId: req.user.id,
        bookId: parseInt(bookId),
        type: 'cart'
      }
    });

    if (existingItem) {
      const updatedItem = await prisma.wishlistItem.update({
        where: { id: existingItem.id },
        data: {
          quantity: existingItem.quantity + quantity
        }
      });
      return res.json(updatedItem);
    }

    const newItem = await prisma.wishlistItem.create({
      data: {
        userId: req.user.id,
        bookId: parseInt(bookId),
        quantity,
        type: 'cart'
      }
    });

    res.status(201).json(newItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
});

// PUT /api/cart/items/:id - Update cart item quantity
router.put('/items/:id', protect, async (req, res) => {
  try {
    const { quantity } = req.body;

    const item = await prisma.wishlistItem.findFirst({
      where: {
        id: parseInt(req.params.id),
        userId: req.user.id,
        type: 'cart'
      }
    });

    if (!item) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    const book = await prisma.book.findUnique({
      where: { id: item.bookId }
    });

    if (book.stock < quantity) {
      return res.status(400).json({ error: 'Insufficient stock' });
    }

    const updatedItem = await prisma.wishlistItem.update({
      where: { id: item.id },
      data: { quantity }
    });

    res.json(updatedItem);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update cart item' });
  }
});

// DELETE /api/cart/items/:id - Remove item from cart
router.delete('/items/:id', protect, async (req, res) => {
  try {
    const item = await prisma.wishlistItem.findFirst({
      where: {
        id: parseInt(req.params.id),
        userId: req.user.id,
        type: 'cart'
      }
    });

    if (!item) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    await prisma.wishlistItem.delete({
      where: { id: item.id }
    });

    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to remove item from cart' });
  }
});

module.exports = router;