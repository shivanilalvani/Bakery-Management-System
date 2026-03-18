const express = require('express');
const auth = require('../middleware/auth');
const Product = require('../models/Product');
const Order = require('../models/Order');

const router = express.Router();

const adminAuth = (req, res, next) => {
  if (req.user.role !== 'admin') return res.status(403).json({ msg: 'Forbidden' });
  next();
};

router.get('/metrics', auth, adminAuth, async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalStockAgg = await Product.aggregate([{ $group: { _id: null, totalStock: { $sum: '$stock' } } }]);
    const totalStock = totalStockAgg[0]?.totalStock || 0;

    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const ordersToday = await Order.countDocuments({ createdAt: { $gte: startOfDay } });
    const revenueAgg = await Order.aggregate([
      { $match: { createdAt: { $gte: startOfDay } } },
      { $group: { _id: null, revenue: { $sum: '$totalPrice' } } }
    ]);
    const revenueToday = revenueAgg[0]?.revenue || 0;

    const outOfStock = await Product.countDocuments({ stock: { $lte: 0 } });
    const highestSoldProduct = await Product.findOne().sort({ sold: -1 }).select('name sold');
    const lowStockProducts = await Product.find({ stock: { $lte: 5 } }).select('name stock');

    res.json({
      totalProducts,
      totalStock,
      ordersToday,
      revenueToday,
      outOfStock,
      highestSold: highestSoldProduct,
      lowStock: lowStockProducts,
    });
  } catch {
    res.status(500).send('Server error');
  }
});

module.exports = router;
