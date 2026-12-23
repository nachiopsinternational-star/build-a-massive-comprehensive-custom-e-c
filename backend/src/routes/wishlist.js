const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// @route   GET api/wishlist
// @desc    Get user's wishlist
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const wishlist = await prisma.wishlist.findUnique({
      where: { userId: req.user.id },
      include: { items: { include: { book: true } } }
    });
    res.json(wishlist);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/wishlist
// @desc    Add item to wishlist
// @access  Private
router.post('/', auth, async (req, res) => {
  const { bookId } = req.body;

  try {
    let wishlist = await prisma.wishlist.findUnique({
      where: { userId: req.user.id }
    });

    if (!wishlist) {
      wishlist = await prisma.wishlist.create({
        data: {
          userId: req.user.id
        }
      });
    }

    const wishlistItem = await prisma.wishlistItem.create({
      data: {
        wishlistId: wishlist.id,
        bookId
      }
    });

    res.json(wishlistItem);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;