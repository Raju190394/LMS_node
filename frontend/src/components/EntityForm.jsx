import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';

export default function EntityForm({ entityName, fetchItem, onSubmit, fields }) {
  const { register, handleSubmit, setValue } = useForm();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (fetchItem) {
      setLoading(true);
      fetchItem().then(data => {
        fields.forEach(f => setValue(f.key, data[f.key]));
        setLoading(false);
      }).catch(() => setLoading(false));
    }
  }, [fetchItem, fields, setValue]);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="p-8 max-w-md mx-auto bg-white shadow rounded">
      <h2 className="text-xl font-bold mb-4">{entityName}</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        {fields.map(field => (
          <input
            key={field.key}
            {...register(field.key)}
            placeholder={field.label}
            type={field.type || 'text'}
            className="w-full p-2 mb-2 border rounded"
          />
        ))}
        <button type="submit" className="w-full bg-blue-500 text-white p-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
}
