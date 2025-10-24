import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';
import EntityForm from '../../components/EntityForm';

export default function StudentForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const fetchStudent = async () => {
    const res = await api.get('/students');
    return res.data.data.find(s => s.id === parseInt(id));
  };

  const handleSubmit = async (data) => {
    try {
      if (id) {
        await api.put(`/students/${id}`, data);
        alert('Student updated!');
      } else {
        await api.post('/students', data);
        alert('Student created!');
      }
      navigate('/students');
    } catch (err) {
      alert(err.response?.data?.error || 'Operation failed');
    }
  };

  const fields = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'class', label: 'Class' },
    { key: 'roll_no', label: 'Roll No' },
  ];

  return (
    <EntityForm
      entityName={id ? 'Edit Student' : 'Create Student'}
      fetchItem={id ? fetchStudent : null}
      onSubmit={handleSubmit}
      fields={fields}
    />
  );
}
