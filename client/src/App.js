import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './context/AuthContext';
import { useContext } from 'react';
import Login from './components/auth/Login';
import Register from './components/auth/Register';

import AdminDashboard from './components/admin/AdminDashboard';
import AdminProducts from './components/admin/AdminProducts';
import AdminOrders from './components/admin/AdminOrders';
import AdminUsers from './components/admin/AdminUsers';
import AdminProfile from './components/admin/AdminProfile';

import CustomerDashboard from './components/customer/CustomerDashboard';
import CustomerProducts from './components/customer/CustomerProducts';
import CustomerOrders from './components/customer/CustomerOrders';
import Cart from './components/customer/Cart';
import CustomerProfile from './components/customer/CustomerProfile';

function AppContent() {
  const { token, role } = useContext(AuthContext);

  return (
    <Routes>
      <Route path="/" element={token ? (role === 'admin' ? <Navigate to="/admin/dashboard" /> : <Navigate to="/customer/dashboard" />) : <Navigate to="/register" />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* Admin routes */}
      <Route path="/admin/dashboard" element={token && role === 'admin' ? <AdminDashboard /> : <Navigate to="/login" />} />
      <Route path="/admin/products" element={token && role === 'admin' ? <AdminProducts /> : <Navigate to="/login" />} />
      <Route path="/admin/orders" element={token && role === 'admin' ? <AdminOrders /> : <Navigate to="/login" />} />
      <Route path="/admin/users" element={token && role === 'admin' ? <AdminUsers /> : <Navigate to="/login" />} />
      <Route path="/admin/profile" element={token && role === 'admin' ? <AdminProfile /> : <Navigate to="/login" />} />

      {/* Customer routes */}
      <Route path="/customer/dashboard" element={token && role === 'customer' ? <CustomerDashboard /> : <Navigate to="/login" />} />
      <Route path="/customer/products" element={token && role === 'customer' ? <CustomerProducts /> : <Navigate to="/login" />} />
      <Route path="/customer/orders" element={token && role === 'customer' ? <CustomerOrders /> : <Navigate to="/login" />} />
      <Route path="/customer/cart" element={token && role === 'customer' ? <Cart /> : <Navigate to="/login" />} />
      <Route path="/customer/profile" element={token && role === 'customer' ? <CustomerProfile /> : <Navigate to="/login" />} />

      <Route path="*" element={<div className="p-4">404 - Not Found</div>} />
    </Routes>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
