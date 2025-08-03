const Owner = require('../models/Owner');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

exports.register = async (req, res) => {
  const { fname, lname, shopName, email, phone, password } = req.body;

  try {
    let owner = await Owner.findOne({ email });
    if (owner) return res.status(400).json({ message: 'Owner already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const secretKey = crypto.randomBytes(4).toString('hex');

    owner = new Owner({
      fname,
      lname,
      shopName,
      email,
      phone,
      password: hashedPassword,
      secretKey,
    });

    await owner.save();

    res.status(201).json({ secretKey });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.login = async (req, res) => {
  const { email, secretKey } = req.body;

  try {
    const owner = await Owner.findOne({ email });
    if (!owner) return res.status(400).json({ message: 'Invalid credentials' });

    if (owner.secretKey !== secretKey) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: owner._id, role: 'owner' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ token, ownerId: owner._id });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
