const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// @route   POST api/reviews
// @desc    Add review
// @access  Private
router.post('/', auth, async (req, res) => {
  const { bookId, rating, comment } = req.body;

  try {
    const review = await prisma.review.create({
      data: {
        userId: req.user.id,
        bookId,
        rating,
        comment
      }
    });

    res.json(review);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/reviews/:bookId
// @desc    Get reviews for a book
// @access  Public
router.get('/:bookId', async (req, res) => {
  try {
    const reviews = await prisma.review.findMany({
      where: { bookId: parseInt(req.params.bookId) },
      include: { user: true }
    });
    res.json(reviews);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;