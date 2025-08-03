const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Owner', required: true },
  name: { type: String, required: true },
  image: { type: String, required: true },
  quantity: { type: Number, required: true },
  cost: { type: Number, required: true }
});

module.exports = mongoose.model('Product', ProductSchema);
