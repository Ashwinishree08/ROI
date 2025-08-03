const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const auth = require('../middleware/auth');

router.post('/', auth, cartController.addToCart);
router.get('/:customerId', auth, cartController.getCartItems);
router.delete('/:id', auth, cartController.removeFromCart);

module.exports = router;
