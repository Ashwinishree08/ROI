const Customer = require('../models/Customer');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res) => {
  const { email, password, phone, age, profession } = req.body;

  try {
    let customer = await Customer.findOne({ email });
    if (customer) return res.status(400).json({ message: 'Customer already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);

    customer = new Customer({
      email,
      password: hashedPassword,
      phone,
      age,
      profession,
    });

    await customer.save();

    res.status(201).json({ message: 'Customer registered' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const customer = await Customer.findOne({ email });
    if (!customer) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, customer.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: customer._id, role: 'customer' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token, customerId: customer._id });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
