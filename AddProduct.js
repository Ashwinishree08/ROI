import React, { useState, useEffect } from 'react';
import API from '../../api/api';
import { useNavigate, useLocation } from 'react-router-dom';
import './AddProduct.css';

const AddProduct = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const productId = queryParams.get('id');

  const [formData, setFormData] = useState({
    name: '',
    image: '',
    quantity: '',
    cost: '',
  });

  const [message, setMessage] = useState('');

  useEffect(() => {
    if (productId) {
      // fetch product data to edit
      API.get(`/products/${productId}`)
        .then((res) => {
          setFormData({
            name: res.data.name,
            image: res.data.image,
            quantity: res.data.quantity,
            cost: res.data.cost,
          });
        })
        .catch(() => setMessage('Failed to load product'));
    }
  }, [productId]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      quantity: Number(formData.quantity),
      cost: Number(formData.cost),
      ownerId: localStorage.getItem('ownerId'),
    };

    try {
      if (productId) {
        await API.put(`/products/${productId}`, payload);
        setMessage('Product updated successfully');
      } else {
        await API.post('/products', payload);
        setMessage('Product added successfully');
      }
      setTimeout(() => navigate('/owner/dashboard'), 2000);
    } catch (error) {
      setMessage('Operation failed');
    }
  };

  return (
    <div className="add-product-container">
      <h2>{productId ? 'Edit Product' : 'Add Product'}</h2>
      {message && <p className="message">{message}</p>}
      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input type="file" onChange={handleImageChange} />
        {formData.image && <img src={formData.image} alt="Preview" className="preview" />}
        <input
          name="quantity"
          placeholder="Quantity"
          type="number"
          value={formData.quantity}
          onChange={handleChange}
          required
          min="1"
        />
        <input
          name="cost"
          placeholder="Cost"
          type="number"
          value={formData.cost}
          onChange={handleChange}
          required
          min="1"
        />
        <button type="submit">{productId ? 'Update' : 'Add'}</button>
      </form>
    </div>
  );
};

export default AddProduct;
