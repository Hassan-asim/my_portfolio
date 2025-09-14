import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate('/admin');
    } catch {
      alert('Failed to log in');
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold">Login</h1>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} className="w-full p-2 mt-4 bg-gray-800" />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} className="w-full p-2 mt-4 bg-gray-800" />
        <button type="submit" className="bg-blue-500 p-2 mt-4">Login</button>
      </form>
    </div>
  );
};

export default Login;
