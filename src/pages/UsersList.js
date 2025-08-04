import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function UsersList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');

    axios.get('http://localhost:8000/api/users', {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    })
      .then(res => setUsers(res.data))
      .catch(err => console.error('Failed to fetch users:', err));
  }, []);

  return (
    <div className="mt-10 bg-white rounded shadow p-6 max-w-5xl mx-auto">
      <h3 className="text-xl font-bold mb-4">Registered Users</h3>
      <div className="overflow-x-auto">
        <table className="min-w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-200 text-left">
              <th className="p-3 border border-gray-300">Name</th>
              <th className="p-3 border border-gray-300">Email</th>
              <th className="p-3 border border-gray-300">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr
                key={user.id}
                className="border-t border-gray-300 hover:bg-gray-100 transition"
              >
                <td className="p-3">{user.name}</td>
                <td className="p-3">{user.email}</td>
                <td className="p-3">
                  {user.role === 'admin' ? (
                    <span className="px-2 py-1 bg-green-200 text-green-800 rounded font-semibold text-sm">Admin</span>
                  ) : (
                    <span className="px-2 py-1 bg-gray-200 text-gray-600 rounded font-semibold text-sm">User</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
