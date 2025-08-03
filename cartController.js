const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.addToCart = async (req, res) => {
  const { customerId, productId, quantity } = req.body;

  try {
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    if (product.quantity < quantity) return res.status(400).json({ message: 'Not enough quantity' });

    let cartItem = await Cart.findOne({ customerId, product: productId });

    if (cartItem) {
      cartItem.quantity += quantity;
    } else {
      cartItem = new Cart({ customerId, product: productId, quantity });
    }

    await cartItem.save();

    res.status(201).json(cartItem);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getCartItems = async (req, res) => {
  try {
    const customerId = req.params.customerId;
    const cartItems = await Cart.find({ customerId }).populate('product');
    res.json(cartItems);
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const cartId = req.params.id;
    await Cart.findByIdAndDelete(cartId);
    res.json({ message: 'Item removed from cart' });
  } catch {
    res.status(500).json({ message: 'Server error' });
  }
};
