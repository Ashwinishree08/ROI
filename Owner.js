const mongoose = require('mongoose');

const OwnerSchema = new mongoose.Schema({
  fname: { type: String, required: true },
  lname: { type: String, required: true },
  shopName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  password: { type: String, required: true },
  secretKey: { type: String, required: true }
});

module.exports = mongoose.model('Owner', OwnerSchema);
