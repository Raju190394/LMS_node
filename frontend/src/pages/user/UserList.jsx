import React, { useEffect, useState, useContext } from 'react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import DataTable from '../../components/DataTable'; // optional reusable table

export default function UserList() {
  const [users, setUsers] = useState([]);
  const { user } = useContext(AuthContext); // get logged-in user
  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchUsers(); }, []);

  // Only admins can edit/delete
  const actions = user?.role === 'admin' ? [
    { label: 'Edit', color: 'bg-blue-500', onClick: (item) => navigate(`/users/edit/${item.id}`) },
    { label: 'Delete', color: 'bg-red-500', onClick: async (item) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        await api.delete(`/users/${item.id}`);
        fetchUsers();
      }}
  ] : null;

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
  ];

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4">Users</h2>
      {user?.role === 'admin' && (
        <button
          className="mb-4 bg-green-500 text-white p-2 rounded"
          onClick={() => navigate('/users/create')}
        >
          Create User
        </button>
      )}

      {/* Using reusable DataTable component */}
      <DataTable columns={columns} data={users} actions={actions} />

      {/* If you don’t want DataTable, you can directly add buttons in your current <table> */}
    </div>
  );
}
