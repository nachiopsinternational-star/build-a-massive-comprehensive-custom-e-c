const express = require('express');
const router = express.Router();
const prisma = require('../prisma');
const config = require('../config');
const stripe = require('stripe')(config.stripeSecretKey || 'sk_test_placeholder');

// Create a checkout session
router.post('/create-session', async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: req.body.items.map(item => ({
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.name,
          },
          unit_amount: item.price * 100,
        },
        quantity: item.quantity,
      })),
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`,
    });
    res.json({ id: session.id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Handle successful payment
router.post('/success', async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.body.session_id);
    const order = await prisma.order.create({
      data: {
        userId: parseInt(req.body.userId),
        items: {
          create: req.body.items.map(item => ({
            bookId: item.bookId,
            quantity: item.quantity,
          })),
        },
        total: session.amount_total / 100,
        status: 'completed',
      },
    });
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;