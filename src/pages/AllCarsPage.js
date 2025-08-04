import React, { useEffect, useState, useCallback } from 'react';
import axios from 'axios';
import CarsList from '../components/CarsList';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AllCarsPage({
  user,
  cart,
  setCart,
  onAddToCart,
  onUpdateCar,
  setShowCartDrawer
}) {
  const [cars, setCars] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryId, setCategoryId] = useState(''); 

  useEffect(() => {
    axios.get('http://localhost:8000/api/categories')
      .then(res => {
        if (Array.isArray(res.data)) setCategories(res.data);
        else if (res.data.data) setCategories(res.data.data);
      })
      .catch(err => {
        console.error('Failed to fetch categories:', err);
      });
  }, []);

const fetchCars = useCallback(() => {
  setLoading(true);
  setError(null);
  const params = new URLSearchParams();
  params.append('all', 'true');
  if (searchTerm) params.append('search', searchTerm);
  if (categoryId) params.append('category_id', categoryId); 

  axios
    .get(`http://localhost:8000/api/cars?${params.toString()}`)
    .then(res => {
     const raw = res.data;
let carArray = [];

if (Array.isArray(raw.data)) {
  carArray = raw.data;
} else if (raw.data?.data) {
  carArray = raw.data.data;
}

setCars(carArray);
      setCars(carArray || []);
    })
    .catch(() => setError('Failed to load cars'))
    .finally(() => setLoading(false));
}, [searchTerm, categoryId]); 


  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchCars();
    }, 500);
    return () => clearTimeout(delayDebounce);
  }, [searchTerm, categoryId, fetchCars]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    delete axios.defaults.headers.common['Authorization'];
    setCart([]);
    navigate('/');
  };

  const Navbar = () => (
    <nav
      style={{ backgroundColor: 'rgba(17, 17, 17, 0.8)' }}
      className="fixed top-0 w-full backdrop-blur-md text-white z-50 shadow-md transition-all duration-300"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <div
          className="text-2xl font-bold tracking-wide cursor-pointer"
          onClick={() => navigate('/')}
        >
          CarRentBuy
        </div>
        <div className="flex items-center space-x-4">
          {user && (
            <>
              <span className="text-sm">{user.name}</span>
              <button
                onClick={handleLogout}
                style={{ borderColor: 'white' }}
                className="px-4 py-1 border rounded hover:bg-white hover:text-black transition"
              >
                Logout
              </button>
              <div className="relative">
                <button
                  onClick={() => setShowCartDrawer(prev => !prev)}
                  aria-label="Toggle Cart"
                  style={{ borderColor: 'white' }}
                  className="relative p-2 border rounded hover:bg-white hover:text-black transition"
                >
                  <ShoppingCart className="w-6 h-6" />
                  {cart?.length > 0 && (
                    <span className="absolute -top-1 -right-1 px-2 py-1 text-xs font-bold text-white bg-red-600 rounded-full">
                      {cart.length}
                    </span>
                  )}
                </button>
              </div>
              {user?.role === 'admin' && (
                <button
                  onClick={() => navigate('/admin')}
                  style={{ borderColor: 'white' }}
                  className="px-4 py-1 border rounded hover:bg-white hover:text-black transition"
                >
                  Admin Panel
                </button>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  );

  return (
    <div
      style={{ backgroundColor: '#0d0d0d', minHeight: '100vh' }}
      className="text-white font-sans"
    >

      <div className="max-w-7xl mx-auto pt-28 px-6 mb-6 flex">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-gray-200 text-black rounded hover:bg-gray-300 transition"
        >
          ← Back
        </button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto px-6 pb-12"
      >
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 tracking-wide">
          All Cars
        </h1>

        <div className="max-w-7xl mx-auto px-6 mb-8 flex flex-col md:flex-row md:items-center md:space-x-4 space-y-4 md:space-y-0">
          <input
            type="text"
            placeholder="Search cars..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            className="flex-grow px-4 py-2 rounded border border-gray-600 bg-[#222] text-black focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <select
            value={categoryId}
            onChange={e => setCategoryId(e.target.value)}
            className="px-4 py-2 rounded border border-gray-600 bg-[#222] text-black focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {loading && <p className="text-center text-gray-400">Loading cars...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        {!loading && !error && (
          <CarsList
            cars={cars}
            onAddToCart={onAddToCart}
            user={user}
            onUpdateCar={onUpdateCar}
          />
        )}
      </motion.div>
    </div>
  );
}
