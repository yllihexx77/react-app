import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../axios';
import UsersList from './UsersList';
import OrdersList from './OrdersList'

const initialCarState = {
  make: '',
  model: '',
  year: '',
  price: '',
  type: 'buy',
  status: 'available',
  category_id: '',
  image: null,
};

function Input({ label, ...props }) {
  return (
    <label className="flex flex-col mb-4 text-black">
      <span className="mb-1 font-semibold">{label}</span>
      <input
        {...props}
        className="px-3 py-2 border border-black rounded focus:outline-none focus:ring-1 focus:ring-black"
      />
    </label>
  );
}

function Select({ label, options, value, onChange }) {
  return (
    <label className="flex flex-col mb-4 text-black">
      <span className="mb-1 font-semibold">{label}</span>
      <select
        value={value}
        onChange={onChange}
        className="px-3 py-2 border border-black rounded focus:outline-none focus:ring-1 focus:ring-black"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function AdminPanel() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const [cars, setCars] = useState([]);
  const [page, setPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [fetchingCars, setFetchingCars] = useState(false);

  const [newCar, setNewCar] = useState(initialCarState);
  const [addingCar, setAddingCar] = useState(false);

  const [editingCar, setEditingCar] = useState(null);
  const [updatingCar, setUpdatingCar] = useState(false);

  const [activeTab, setActiveTab] = useState('cars'); // 'cars', 'users', 'orders'
  const [showAddCar, setShowAddCar] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (!token || !storedUser) {
      navigate('/');
      return;
    }

    try {
      const userObj = JSON.parse(storedUser);
      if (!userObj || userObj.role !== 'admin') {
        navigate('/');
        return;
      }
      setUser(userObj);
    } catch {
      navigate('/');
      return;
    } finally {
      setLoadingUser(false);
    }
  }, [navigate]);

  useEffect(() => {
    if (!user) return;
    if (activeTab !== 'cars') return;

    setFetchingCars(true);
    const token = localStorage.getItem('token');

    axios
      .get(`http://localhost:8000/api/cars?page=${page}&per_page=5`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        const responseData = res.data.data;
        if (Array.isArray(responseData.data)) {
          setCars(responseData.data);
          setLastPage(responseData.last_page || 1);
        } else {
          setCars([]);
          setLastPage(1);
        }
      })
      .catch(() => {
        setCars([]);
      })
      .finally(() => setFetchingCars(false));
  }, [user, page, activeTab]);

  const handleNewCarChange = (field, value) => {
    setNewCar((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddCar = () => {
    if (
      !newCar.make.trim() ||
      !newCar.model.trim() ||
      !newCar.year ||
      !newCar.price
    ) {
      alert('Please fill all required fields');
      return;
    }
    setAddingCar(true);

    const formData = new FormData();
    formData.append('make', newCar.make.trim());
    formData.append('model', newCar.model.trim());
    formData.append('year', newCar.year);
    formData.append('price', newCar.price);
    formData.append('type', newCar.type);
    formData.append('status', newCar.status);
    formData.append('category_id', newCar.category_id || '');
    if (newCar.image) formData.append('image', newCar.image);

    const token = localStorage.getItem('token');

    axios
      .post('http://localhost:8000/api/cars', formData, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setCars((prev) => [res.data, ...prev]);
        setNewCar(initialCarState);
        setShowAddCar(false);
      })
      .catch(() => alert('Failed to add car'))
      .finally(() => setAddingCar(false));
  };

  const startEditing = (car) => {
    setEditingCar({ ...car, category_id: car.category_id || '', image: null });
  };

  const handleEditChange = (field, value) => {
    setEditingCar((prev) => ({ ...prev, [field]: value }));
  };

  const handleUpdateCar = () => {
    if (
      !editingCar.make.trim() ||
      !editingCar.model.trim() ||
      !editingCar.year ||
      !editingCar.price
    ) {
      alert('Please fill all required fields');
      return;
    }

    setUpdatingCar(true);

    const formData = new FormData();
    formData.append('make', editingCar.make.trim());
    formData.append('model', editingCar.model.trim());
    formData.append('year', editingCar.year);
    formData.append('price', editingCar.price);
    formData.append('type', editingCar.type);
    formData.append('status', editingCar.status);
    formData.append('category_id', editingCar.category_id || '');
    if (editingCar.image) formData.append('image', editingCar.image);
    formData.append('_method', 'PUT');

    const token = localStorage.getItem('token');

    axios
      .post(`http://localhost:8000/api/cars/${editingCar.id}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setCars((prev) =>
          prev.map((c) => (c.id === editingCar.id ? res.data : c))
        );
        setEditingCar(null);
      })
      .catch(() => alert('Failed to update car'))
      .finally(() => setUpdatingCar(false));
  };

  if (loadingUser) return <p className="text-black text-center mt-20">Loading...</p>;

  return (
    <div className="bg-white min-h-screen mt-20 font-sans text-black">
      {/* Sidebar */}
      <nav className="fixed top-0 left-0 h-full w-60 border-r border-black flex flex-col p-6">
        <h1
          className="text-3xl font-bold mb-12 cursor-pointer"
          onClick={() => navigate('/')}
        >
          Admin Panel
        </h1>

        <button
          onClick={() => setActiveTab('cars')}
          className={`mb-4 w-full text-left px-4 py-3 rounded border border-black ${
            activeTab === 'cars' ? 'bg-gray-300' : 'hover:bg-gray-200'
          }`}
        >
          Manage Cars
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`mb-4 w-full text-left px-4 py-3 rounded border border-black ${
            activeTab === 'users' ? 'bg-gray-300' : 'hover:bg-gray-200'
          }`}
        >
          Manage Users
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`mb-4 w-full text-left px-4 py-3 rounded border border-black ${
            activeTab === 'orders' ? 'bg-gray-300' : 'hover:bg-gray-200'
          }`}
        >
          View Orders
        </button>
      </nav>

      {/* Content */}
      <main className="ml-60 p-8 max-w-7xl mx-auto min-h-screen">
 {activeTab === 'cars' && (
  <>
    <div className="flex justify-between items-center mb-8">
      <h2 className="text-4xl font-bold">Manage Cars</h2>
      <button
        onClick={() => setShowAddCar((v) => !v)}
        className="px-5 py-2 rounded border border-black hover:bg-gray-200 transition"
      >
        {showAddCar ? 'Hide Add Car' : 'Add New Car'}
      </button>
    </div>

    {showAddCar && (
      <section className="mb-10 p-6 rounded border border-black bg-white">
        {/* Add Car form here (same as before) */}
      </section>
    )}

    {/* EDIT FORM */}
    {editingCar && (
      <section className="mb-10 p-6 rounded border border-black bg-white">
        <h3 className="text-2xl font-semibold mb-4">Edit Car</h3>
        <Input
          label="Make"
          value={editingCar.make}
          onChange={(e) => handleEditChange('make', e.target.value)}
          required
        />
        <Input
          label="Model"
          value={editingCar.model}
          onChange={(e) => handleEditChange('model', e.target.value)}
          required
        />
        <Input
          label="Year"
          type="number"
          value={editingCar.year}
          onChange={(e) => handleEditChange('year', e.target.value)}
          required
          min="1900"
          max={new Date().getFullYear()}
        />
        <Input
          label="Price"
          type="number"
          value={editingCar.price}
          onChange={(e) => handleEditChange('price', e.target.value)}
          required
          min="0"
          step="0.01"
        />
        <Select
          label="Type"
          value={editingCar.type}
          onChange={(e) => handleEditChange('type', e.target.value)}
          options={[
            { label: 'Buy', value: 'buy' },
            { label: 'Rent', value: 'rent' },
          ]}
        />
        <Select
          label="Status"
          value={editingCar.status}
          onChange={(e) => handleEditChange('status', e.target.value)}
          options={[
            { label: 'Available', value: 'available' },
            { label: 'Sold', value: 'sold' },
          ]}
        />
        <Input
          label="Category ID"
          value={editingCar.category_id}
          onChange={(e) => handleEditChange('category_id', e.target.value)}
        />
        <label className="flex flex-col mb-4 text-black">
          Image
          <input
            type="file"
            onChange={(e) =>
              handleEditChange('image', e.target.files ? e.target.files[0] : null)
            }
            className="mt-1"
          />
        </label>

        <div className="flex justify-end gap-4 mt-6">
          <button
            onClick={handleUpdateCar}
            disabled={updatingCar}
            className="px-6 py-2 rounded border border-black hover:bg-gray-200 disabled:opacity-50"
          >
            {updatingCar ? 'Updating...' : 'Update Car'}
          </button>
          <button
            onClick={() => setEditingCar(null)}
            disabled={updatingCar}
            className="px-6 py-2 rounded border border-black hover:bg-gray-200 disabled:opacity-50"
          >
            Cancel
          </button>
        </div>
      </section>
    )}

    {/* CARS LIST */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {fetchingCars && <p>Loading cars...</p>}
      {!fetchingCars && cars.length === 0 && <p>No cars found.</p>}

      {cars.map((car) => (
        <div
          key={car.id}
          className="p-6 rounded border border-black flex flex-col bg-white"
        >
          <h3 className="text-xl font-semibold mb-2">
            {car.make} {car.model} ({car.year})
          </h3>
          <p className="mb-4">
            Price: ${car.price} | Type: {car.type} | Status: {car.status}
          </p>
          <div className="mt-auto flex gap-3">
            <button
              onClick={() => startEditing(car)}
              className="flex-1 rounded border border-black hover:bg-gray-200 py-2"
            >
              Edit
            </button>
            <button
              onClick={() => {
                if (window.confirm('Delete this car?')) {
                  axios
                    .delete(`http://localhost:8000/api/cars/${car.id}`, {
                      headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
                    })
                    .then(() => {
                      setCars((prev) => prev.filter((c) => c.id !== car.id));
                    })
                    .catch(() => alert('Failed to delete car'));
                }
              }}
              className="flex-1 rounded border border-black hover:bg-gray-200 py-2"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>

    {/* Pagination */}
    <div className="flex justify-center gap-6 mt-10">
      <button
        onClick={() => setPage((p) => Math.max(p - 1, 1))}
        disabled={page <= 1}
        className="px-5 py-2 rounded border border-black hover:bg-gray-200 disabled:opacity-50"
      >
        Previous
      </button>
      <span className="self-center">Page {page} of {lastPage}</span>
      <button
        onClick={() => setPage((p) => Math.min(p + 1, lastPage))}
        disabled={page >= lastPage}
        className="px-5 py-2 rounded border border-black hover:bg-gray-200 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  </>
)}


        {activeTab === 'users' && (
          <UsersList user={user} />
        )}

        {activeTab === 'orders' && (
          <OrdersList />
        )}
      </main>
    </div>
  );
}
