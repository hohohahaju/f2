import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const EditStudent = ({ students, updateStudent }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const currentStudent = students.find(s => s.id === parseInt(id));

  const [formData, setFormData] = useState(currentStudent || { name: '', gender: 'Male', major: '', email: '' });

  if (!currentStudent) return <p>Student profile not found.</p>;

  const handleSubmit = (e) => {
    e.preventDefault();
    updateStudent(formData);
    navigate('/students');
  };

  return (
    <div>
      <h2>Edit Student Info</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
        <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
        <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <input type="text" value={formData.major} onChange={e => setFormData({...formData, major: e.target.value})} />
        <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
        <button type="submit" style={{ padding: '10px', background: 'orange', color: '#fff', border: 'none', cursor: 'pointer' }}>Update Details</button>
      </form>
    </div>
  );
};

export default EditStudent;
