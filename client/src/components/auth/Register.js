import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      await axios.post('https://bakery-management-system-mq4i.onrender.com/api/auth/register', form);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.msg || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto p-4 mt-12">
      <h1 className="text-2xl mb-4">Register</h1>
      <form onSubmit={onSubmit} className="space-y-4">
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={onChange} className="w-full p-2 border" required />
        <input type="email" name="email" placeholder="Email" value={form.email} onChange={onChange} className="w-full p-2 border" required />
        <input type="password" name="password" placeholder="Password" value={form.password} onChange={onChange} className="w-full p-2 border" required />
        <select name="role" value={form.role} onChange={onChange} className="w-full p-2 border">
          <option value="customer">Customer</option>
          <option value="admin">Admin</option>
        </select>
        <button type="submit" className="w-full bg-blue-600 py-2 text-white rounded">Register</button>
        {error && <p className="text-red-600">{error}</p>}
      </form>
      <p className="mt-4 text-center">
        Already have an account? <Link to="/login" className="text-blue-600 hover:underline">Login here</Link>
      </p>
    </div>
  );
}
