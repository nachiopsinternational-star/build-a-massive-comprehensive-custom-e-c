const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { protect } = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/reviews/book/:bookId - Get reviews for a book
router.get('/book/:bookId', async (req, res) => {
  try {
    const reviews = await prisma.review.findMany({
      where: {
        bookId: parseInt(req.params.bookId)
      },
      include: {
        user: {
          select: {
            id: true,
            name: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch reviews' });
  }
});

// POST /api/reviews - Create review
router.post('/', protect, async (req, res) => {
  try {
    const { bookId, rating, comment } = req.body;

    const book = await prisma.book.findUnique({
      where: { id: parseInt(bookId) }
    });

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const existingReview = await prisma.review.findFirst({
      where: {
        userId: req.user.id,
        bookId: parseInt(bookId)
      }
    });

    if (existingReview) {
      return res.status(400).json({ error: 'You have already reviewed this book' });
    }

    const review = await prisma.review.create({
      data: {
        userId: req.user.id,
        bookId: parseInt(bookId),
        rating: parseInt(rating),
        comment
      }
    });

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create review' });
  }
});

// PUT /api/reviews/:id - Update review
router.put('/:id', protect, async (req, res) => {
  try {
    const { rating, comment } = req.body;

    const review = await prisma.review.findFirst({
      where: {
        id: parseInt(req.params.id),
        userId: req.user.id
      }
    });

    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    const updatedReview = await prisma.review.update({
      where: { id: review.id },
      data: {
        rating: parseInt(rating),
        comment
      }
    });

    res.json(updatedReview);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update review' });
  }
});

// DELETE /api/reviews/:id - Delete review
router.delete('/:id', protect, async (req, res) => {
  try {
    const review = await prisma.review.findFirst({
      where: {
        id: parseInt(req.params.id),
        userId: req.user.id
      }
    });

    if (!review) {
      return res.status(404).json({ error: 'Review not found' });
    }

    await prisma.review.delete({
      where: { id: review.id }
    });

    res.json({ message: 'Review deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete review' });
  }
});

module.exports = router;