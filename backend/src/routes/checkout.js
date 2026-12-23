const express = require('express');
const { PrismaClient } = require('@prisma/client');
const { protect } = require('../middleware/auth');
const Stripe = require('stripe');

const router = express.Router();
const prisma = new PrismaClient();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// POST /api/checkout - Create checkout session
router.post('/', protect, async (req, res) => {
  try {
    const { shippingAddress, paymentMethodId } = req.body;

    const cartItems = await prisma.wishlistItem.findMany({
      where: {
        userId: req.user.id,
        type: 'cart'
      },
      include: {
        book: true
      }
    });

    if (cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    const total = cartItems.reduce((sum, item) => sum + item.book.price * item.quantity, 0);

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: cartItems.map(item => ({
        price_data: {
          currency: 'usd',
          product_data: {
            name: item.book.title,
            description: item.book.description
          },
          unit_amount: Math.round(item.book.price * 100)
        },
        quantity: item.quantity
      })),
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL}/order-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/cart`,
      metadata: {
        userId: req.user.id.toString(),
        shippingAddress: JSON.stringify(shippingAddress)
      }
    });

    res.json({ url: session.url });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});

// POST /api/checkout/webhook - Handle Stripe webhook
router.post('/webhook', async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const userId = parseInt(session.metadata.userId);
    const shippingAddress = JSON.parse(session.metadata.shippingAddress);

    const cartItems = await prisma.wishlistItem.findMany({
      where: {
        userId,
        type: 'cart'
      },
      include: {
        book: true
      }
    });

    const orderItems = cartItems.map(item => ({
      bookId: item.bookId,
      quantity: item.quantity,
      price: item.book.price
    }));

    const total = cartItems.reduce((sum, item) => sum + item.book.price * item.quantity, 0);

    const order = await prisma.order.create({
      data: {
        userId,
        total,
        status: 'paid',
        shippingAddress,
        items: {
          create: orderItems
        }
      }
    });

    // Update stock
    for (const item of cartItems) {
      await prisma.book.update({
        where: { id: item.bookId },
        data: {
          stock: { decrement: item.quantity }
        }
      });
    }

    // Clear cart
    await prisma.wishlistItem.deleteMany({
      where: {
        userId,
        type: 'cart'
      }
    });
  }

  res.json({ received: true });
});

module.exports = router;