const mongoose = require('mongoose');

const CustomerSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  phone: { type: String, required: true },
  age: { type: Number, required: true },
  profession: { type: String, required: true }
});

module.exports = mongoose.model('Customer', CustomerSchema);
