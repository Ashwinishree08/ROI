import React from 'react';
import { Routes, Route } from 'react-router-dom';

import HomeSelector from './components/Shared/HomeSelector';

import OwnerSignup from './components/Owner/OwnerSignup';
import OwnerLogin from './components/Owner/OwnerLogin';
import OwnerDashboard from './components/Owner/OwnerDashboard';
import AddProduct from './components/Owner/AddProduct';

import CustomerSignup from './components/Customer/CustomerSignup';
import CustomerLogin from './components/Customer/CustomerLogin';
import CustomerHome from './components/Customer/CustomerHome';
import Cart from './components/Customer/Cart';
import ProductDetails from './components/Customer/ProductDetails';

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeSelector />} />

      {/* Owner Routes */}
      <Route path="/owner/signup" element={<OwnerSignup />} />
      <Route path="/owner/login" element={<OwnerLogin />} />
      <Route path="/owner/dashboard" element={<OwnerDashboard />} />
      <Route path="/owner/add-product" element={<AddProduct />} />

      {/* Customer Routes */}
      <Route path="/customer/signup" element={<CustomerSignup />} />
      <Route path="/customer/login" element={<CustomerLogin />} />
      <Route path="/customer/home" element={<CustomerHome />} />
      <Route path="/customer/cart" element={<Cart />} />
      <Route path="/customer/product/:id" element={<ProductDetails />} />
    </Routes>
  );
}

export default App;
