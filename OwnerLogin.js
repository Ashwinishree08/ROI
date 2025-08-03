import React, { useState } from 'react';
import API from '../../api/api';
import { useNavigate } from 'react-router-dom';
import './OwnerAuth.css';

const OwnerLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    secretKey: '',
  });

  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/owners/login', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', 'owner');
      localStorage.setItem('ownerId', res.data.ownerId);
      navigate('/owner/dashboard');
    } catch (error) {
      setMessage(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-container">
      <h2>Owner Login</h2>
      {message && <p className="message">{message}</p>}
      <form onSubmit={handleSubmit}>
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input name="secretKey" placeholder="Secret Key" onChange={handleChange} required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default OwnerLogin;
