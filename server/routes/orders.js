const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');
const auth = require('../middleware/auth');

const router = express.Router();

// Place an order
router.post('/', auth, async (req, res) => {
  const { items, totalPrice } = req.body;

  const order = new Order({
    user: req.user.id,
    items,
    totalPrice,
  });
  await order.save();

  for (let item of items) {
    await Product.findByIdAndUpdate(item.product, {
      $inc: { sold: item.quantity, stock: -item.quantity },
    });
  }

  res.json(order);
});

// Customer: get own orders
router.get('/my', auth, async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).populate('items.product');
  res.json(orders);
});

// Admin: get all orders
router.get('/', auth, (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Forbidden' });
  next();
}, async (req, res) => {
  const orders = await Order.find().populate('user').populate('items.product');
  res.json(orders);
});

// Admin: update order status
router.put('/:id', auth, (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Forbidden' });
  next();
}, async (req, res) => {
  const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(order);
});

module.exports = router;
