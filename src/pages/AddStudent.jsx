import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddStudent = ({ addStudent }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', gender: 'Male', major: '', email: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.major || !formData.email) return alert("Fill all fields");
    addStudent(formData);
    navigate('/students'); // Route back to the list
  };

  return (
    <div>
      <h2>Add New Student</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '300px' }}>
        <input type="text" placeholder="Name" onChange={e => setFormData({...formData, name: e.target.value})} />
        <select onChange={e => setFormData({...formData, gender: e.target.value})}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <input type="text" placeholder="Major" onChange={e => setFormData({...formData, major: e.target.value})} />
        <input type="email" placeholder="Email" onChange={e => setFormData({...formData, email: e.target.value})} />
        <button type="submit" style={{ padding: '10px', background: 'green', color: '#fff', border: 'none', cursor: 'pointer' }}>Add Student</button>
      </form>
    </div>
  );
};

export default AddStudent;