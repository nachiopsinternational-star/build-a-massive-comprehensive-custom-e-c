const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/admin');

const router = express.Router();
const prisma = new PrismaClient();

// GET /api/books - List books with filtering, sorting, and pagination
router.get('/', async (req, res) => {
  try {
    const { genre, author, minPrice, maxPrice, minRating, sort, page = 1, limit = 20 } = req.query;
    
    const where = {};
    if (genre) where.genre = genre;
    if (author) where.author = { contains: author, mode: 'insensitive' };
    if (minPrice || maxPrice) {
      where.price = {};
      if (minPrice) where.price.gte = parseFloat(minPrice);
      if (maxPrice) where.price.lte = parseFloat(maxPrice);
    }
    if (minRating) {
      where.reviews = {
        some: {
          rating: { gte: parseInt(minRating) }
        }
      };
    }

    const orderBy = {};
    if (sort === 'price_asc') orderBy.price = 'asc';
    else if (sort === 'price_desc') orderBy.price = 'desc';
    else if (sort === 'rating') orderBy.reviews = { _count: 'desc' }; // Simplified, might need aggregation
    else orderBy.createdAt = 'desc';

    const skip = (parseInt(page) - 1) * parseInt(limit);
    const take = parseInt(limit);

    const [books, total] = await Promise.all([
      prisma.book.findMany({
        where,
        orderBy,
        skip,
        take,
        include: {
          reviews: {
            select: {
              rating: true,
              count: true
            }
          }
        }
      }),
      prisma.book.count({ where })
    ]);

    // Calculate average rating for each book
    const booksWithRatings = books.map(book => {
      const avgRating = book.reviews.length > 0 
        ? book.reviews.reduce((sum, r) => sum + r.rating, 0) / book.reviews.length 
        : 0;
      return {
        ...book,
        averageRating: avgRating,
        reviewCount: book.reviews.length
      };
    });

    res.json({
      books: booksWithRatings,
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / parseInt(limit))
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch books' });
  }
});

// GET /api/books/:id - Get single book details
router.get('/:id', async (req, res) => {
  try {
    const book = await prisma.book.findUnique({
      where: { id: parseInt(req.params.id) },
      include: {
        reviews: {
          include: {
            user: {
              select: {
                id: true,
                name: true
              }
            }
          },
          orderBy: { createdAt: 'desc' }
        }
      }
    });

    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const avgRating = book.reviews.length > 0 
      ? book.reviews.reduce((sum, r) => sum + r.rating, 0) / book.reviews.length 
      : 0;

    res.json({
      ...book,
      averageRating: avgRating,
      reviewCount: book.reviews.length
    });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch book' });
  }
});

// POST /api/books - Create new book (Admin only)
router.post('/', protect, adminOnly, async (req, res) => {
  try {
    const { title, author, description, price, stock, genre, coverImage, isbn } = req.body;

    const book = await prisma.book.create({
      data: {
        title,
        author,
        description,
        price: parseFloat(price),
        stock: parseInt(stock),
        genre,
        coverImage,
        isbn
      }
    });

    res.status(201).json(book);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create book' });
  }
});

// PUT /api/books/:id - Update book (Admin only)
router.put('/:id', protect, adminOnly, async (req, res) => {
  try {
    const { title, author, description, price, stock, genre, coverImage, isbn } = req.body;

    const book = await prisma.book.update({
      where: { id: parseInt(req.params.id) },
      data: {
        title,
        author,
        description,
        price: parseFloat(price),
        stock: parseInt(stock),
        genre,
        coverImage,
        isbn
      }
    });

    res.json(book);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update book' });
  }
});

// DELETE /api/books/:id - Delete book (Admin only)
router.delete('/:id', protect, adminOnly, async (req, res) => {
  try {
    await prisma.book.delete({
      where: { id: parseInt(req.params.id) }
    });

    res.json({ message: 'Book deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete book' });
  }
});

module.exports = router;