import React, { useState } from 'react';
import StudentTable from '../components/StudentTable';
import SearchBar from '../components/SearchBar';

const Students = ({ students, deleteStudent }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Search logic filtering by name
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h2>Student List</h2>
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      {filteredStudents.length > 0 ? (
        <StudentTable students={filteredStudents} deleteStudent={deleteStudent} />
      ) : (
        <p>No students found matching that name.</p>
      )}
    </div>
  );
};

export default Students;