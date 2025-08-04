import React, { useState } from 'react';
import axios from '../axios';

export default function Login({ onLogin, onSwitchToRegister }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    axios.post('http://localhost:8000/api/login', { email, password })
      .then(res => {
        onLogin(res.data.user, res.data.token);
      })
      .catch(err => {
        setError(err.response?.data?.message || 'Login failed');
      });
  }

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Login</h2>
      {error && <p className="mb-4 text-red-600">{error}</p>}
      <form onSubmit={handleSubmit}>
        <label className="block mb-2">Email</label>
        <input 
          type="email" 
          className="w-full border p-2 rounded mb-4" 
          value={email} 
          onChange={e => setEmail(e.target.value)} 
          required
        />

        <label className="block mb-2">Password</label>
        <input 
          type="password" 
          className="w-full border p-2 rounded mb-4" 
          value={password} 
          onChange={e => setPassword(e.target.value)} 
          required
        />

        <button 
          type="submit" 
          className="w-full bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition"
        >
          Login
        </button>
      </form>
      <p className="mt-4 text-center">
        Don't have an account?{' '}
        <button 
          onClick={onSwitchToRegister} 
          className="text-indigo-600 hover:underline"
        >
          Register here
        </button>
      </p>
    </div>
  );
}
