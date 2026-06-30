import React from 'react';
import { Link } from 'react-router-dom';

const StudentTable = ({ students, deleteStudent }) => {
  return (
    <div className="table-wrapper">
      <table className="custom-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Gender</th>
            <th>Major</th>
            <th style={{ textAlign: 'right' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td style={{ fontWeight: 'bold' }}>{student.id}</td>
              <td style={{ color: '#1a1a1a', fontWeight: '500' }}>{student.name}</td>
              <td>
                <span className={`badge ${student.gender === 'Male' ? 'badge-male' : 'badge-female'}`}>
                  {student.gender}
                </span>
              </td>
              <td>{student.major}</td>
              <td style={{ textAlign: 'right' }}>
                <Link to={`/student/${student.id}`} className="btn-action btn-view">View</Link>
                <Link to={`/edit-student/${student.id}`} className="btn-action btn-edit">Edit</Link>
                <button onClick={() => deleteStudent(student.id)} className="btn-action btn-delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentTable;