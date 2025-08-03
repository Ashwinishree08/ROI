import React, { useEffect, useState } from 'react';
import API from '../../api/api';
import { useParams, useNavigate } from 'react-router-dom';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');

  useEffect(() => {
    API.get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch(() => alert('Failed to load product'));
  }, [id]);

  const handleAddToCart = async () => {
    try {
      await API.post('/cart', {
        productId: product._id,
        quantity,
        customerId: localStorage.getItem('customerId'),
      });
      setMessage('Added to cart!');
    } catch {
      setMessage('Failed to add to cart');
    }
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-details">
      <img src={product.image} alt={product.name} />
      <div className="details">
        <h2>{product.name}</h2>
        <p>Available Quantity: {product.quantity}</p>
        <p>Cost: ₹{product.cost}</p>
        <input
          type="number"
          min="1"
          max={product.quantity}
          value={quantity}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
        <button onClick={handleAddToCart}>Add to Cart</button>
        {message && <p className="message">{message}</p>}
        <button onClick={() => navigate('/customer/cart')}>Go to Cart</button>
      </div>
    </div>
  );
};

export default ProductDetails;
