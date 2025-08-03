import React, { useState } from 'react';
import API from '../../api/api';
import { useNavigate } from 'react-router-dom';
import './CustomerAuth.css';

const CustomerSignup = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    phone: '',
    age: '',
    profession: '',
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/customers/register', formData);
      setMessage('Registration successful! Redirecting to login...');
      setTimeout(() => navigate('/customer/login'), 3000);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Error registering');
    }
  };

  return (
    <div className="auth-container">
      <h2>Customer Signup</h2>
      {message && <p className="message">{message}</p>}
      <form onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <input name="phone" placeholder="Phone" onChange={handleChange} required />
        <input
          name="age"
          placeholder="Age"
          type="number"
          onChange={handleChange}
          required
          min="1"
        />
        <input name="profession" placeholder="Profession" onChange={handleChange} required />
        <button type="submit">Signup</button>
      </form>
    </div>
  );
};

export default CustomerSignup;
