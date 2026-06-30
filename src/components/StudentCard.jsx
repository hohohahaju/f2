import React from 'react';
import { Link } from 'react-router-dom';

const StudentCard = ({ student }) => {
  return (
    <div style={{ border: '1px solid #ccc', borderRadius: '5px', padding: '15px', margin: '10px 0', width: '250px' }}>
      <h3>{student.name}</h3>
      <p><strong>Major:</strong> {student.major}</p>
      <Link to={`/student/${student.id}`} style={{ color: 'blue' }}>View Details</Link>
    </div>
  );
};

export default StudentCard;