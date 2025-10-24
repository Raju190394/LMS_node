import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/axios';
import { useNavigate, useParams } from 'react-router-dom';
import EntityForm from '../../components/EntityForm'; // optional reusable form

export default function UserForm() {
  const { id } = useParams(); // for edit
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, setValue } = useForm();

  // Fetch user data if editing
  useEffect(() => {
    if (id) {
      setLoading(true);
      api.get('/users')
        .then(res => {
          const user = res.data.data.find(u => u.id === parseInt(id));
          if (user) {
            setValue('name', user.name);
            setValue('email', user.email);
          }
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }
  }, [id, setValue]);

  const onSubmit = async (data) => {
    try {
      if (id) {
        await api.put(`/users/${id}`, data);
        alert('User updated successfully!');
      } else {
        await api.post('/users', data);
        alert('User created successfully!');
      }
      navigate('/users');
    } catch (err) {
      alert(err.response?.data?.error || 'Operation failed');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-8 max-w-md mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">{id ? 'Edit User' : 'Create User'}</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          {...register('name')}
          placeholder="Name"
          className="w-full p-2 mb-2 border rounded"
        />
        <input
          {...register('email')}
          placeholder="Email"
          className="w-full p-2 mb-2 border rounded"
        />
        {!id && (
          <input
            {...register('password')}
            type="password"
            placeholder="Password"
            className="w-full p-2 mb-2 border rounded"
          />
        )}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded"
        >
          {id ? 'Update' : 'Create'}
        </button>
      </form>
    </div>
  );
}
