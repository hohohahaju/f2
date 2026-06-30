import React from 'react';
import { useParams, Link } from 'react-router-dom';

const StudentDetail = ({ students }) => {
  const { id } = useParams();
  const student = students.find(s => s.id === parseInt(id));

  if (!student) return <h3>Student Record Not Found</h3>;

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', maxWidth: '400px' }}>
      <h2>Student Details</h2>
      <p><strong>ID:</strong> {student.id}</p>
      <p><strong>Name:</strong> {student.name}</p>
      <p><strong>Gender:</strong> {student.gender}</p>
      <p><strong>Major:</strong> {student.major}</p>
      <p><strong>Email:</strong> {student.email}</p>
      <Link to="/students" style={{ display: 'inline-block', marginTop: '15px' }}>&larr; Back to List</Link>
    </div>
  );
};

export default StudentDetail;