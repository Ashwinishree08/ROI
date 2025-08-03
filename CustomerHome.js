import React, { useEffect, useState } from 'react';
import API from '../../api/api';
import { useNavigate } from 'react-router-dom';
import './CustomerHome.css';

const CustomerHome = () => {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    API.get('/products')
      .then((res) => setProducts(res.data))
      .catch(() => alert('Failed to load products'));
  }, []);

  return (
    <div className="customer-home">
      <h2>All Products</h2>
      <div className="product-list">
        {products.length === 0 && <p>No products available.</p>}
        {products.map((product) => (
          <div
            key={product._id}
            className="product-card"
            onClick={() => navigate(`/customer/product/${product._id}`)}
          >
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Quantity: {product.quantity}</p>
            <p>Cost: ₹{product.cost}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomerHome;
