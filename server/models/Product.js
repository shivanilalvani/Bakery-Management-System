const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name:        { type: String },
  category:    { type: String },
  description: { type: String },
  price:       { type: Number },
  stock:       { type: Number },
  sold:        { type: Number, default: 0 }
});

module.exports = mongoose.model('Product', ProductSchema);
