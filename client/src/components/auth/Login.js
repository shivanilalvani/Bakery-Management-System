import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('https://bakery-management-system-mq4i.onrender.com/api/auth/login', form);
      login(res.data.token);
      if (res.data.role === 'admin') navigate('/admin/dashboard');
      else navigate('/customer/dashboard');
    } catch (err) {
      setError(err.response?.data?.msg || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 mt-12">
      <h1 className="text-2xl mb-4">Login</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={onChange} className="w-full p-2 border" required />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={onChange} className="w-full p-2 border" required />
        <button type="submit" className="w-full bg-green-600 py-2 text-white rounded">Login</button>
        {error && <p className="text-red-600">{error}</p>}
      </form>
      <p className="mt-4 text-center">
        Don't have an account? <Link to="/register" className="text-blue-600 hover:underline">Register here</Link>
      </p>
    </div>
  );
}
