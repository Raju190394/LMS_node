import React, { useEffect, useState, useContext } from 'react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import DataTable from '../../components/DataTable';

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const fetchStudents = async () => {
    try {
      const res = await api.get('/students');
      setStudents(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  const actions = user?.role === 'admin' ? [
    { label: 'Edit', color: 'bg-blue-500', onClick: (item) => navigate(`/students/edit/${item.id}`) },
    { label: 'Delete', color: 'bg-red-500', onClick: async (item) => {
        if (!window.confirm('Delete this student?')) return;
        await api.delete(`/students/${item.id}`);
        fetchStudents();
      }}
  ] : null;

  const columns = [
    { key: 'id', label: 'ID' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'class', label: 'Class' },
  ];

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4">Students</h2>
      {user?.role === 'admin' && (
        <button
          className="mb-4 bg-green-500 text-white p-2 rounded"
          onClick={() => navigate('/students/create')}
        >
          Create Student
        </button>
      )}
      <DataTable columns={columns} data={students} actions={actions} />
    </div>
  );
}
