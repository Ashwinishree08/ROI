import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomeSelector.css';

const HomeSelector = () => {
  const navigate = useNavigate();

  return (
    <div className="home-selector">
      <h2>Welcome! Choose Your Role</h2>
      <div className="buttons">
        <button onClick={() => navigate('/owner/login')}>Owner</button>
        <button onClick={() => navigate('/customer/login')}>Customer</button>
      </div>
    </div>
  );
};

export default HomeSelector;
