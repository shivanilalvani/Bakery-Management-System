const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  items: [{
    product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    quantity: { type: Number }
  }],
  totalPrice: { type: Number },
  status:     { type: String, enum: ['Pending', 'Confirmed', 'Delivered', 'Cancelled'], default: 'Pending' },
  createdAt:  { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', OrderSchema);
