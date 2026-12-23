const express = require('express');
const router = express.Router();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

// Get reviews for a book
router.get('/:bookId', async (req, res) => {
  try {
    const reviews = await prisma.review.findMany({
      where: { bookId: parseInt(req.params.bookId) },
      include: { user: true },
    });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Add a review for a book
router.post('/:bookId', async (req, res) => {
  try {
    const review = await prisma.review.create({
      data: {
        bookId: parseInt(req.params.bookId),
        userId: req.body.userId,
        rating: req.body.rating,
        comment: req.body.comment,
      },
    });
    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update a review
router.put('/:reviewId', async (req, res) => {
  try {
    const review = await prisma.review.update({
      where: { id: parseInt(req.params.reviewId) },
      data: {
        rating: req.body.rating,
        comment: req.body.comment,
      },
    });
    res.json(review);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete a review
router.delete('/:reviewId', async (req, res) => {
  try {
    await prisma.review.delete({
      where: { id: parseInt(req.params.reviewId) },
    });
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;