import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Students from './pages/Students';
import AddStudent from './pages/AddStudent';
import EditStudent from './pages/EditStudent';
import StudentDetail from './pages/StudentDetail';
import About from './pages/About';
import NotFound from './pages/NotFound';
import './App.css'; // Your plain CSS stylesheet

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "John Doe", gender: "Male", major: "Computer Science", email: "john@example.com" },
    { id: 2, name: "Jane Smith", gender: "Female", major: "Information Technology", email: "jane@example.com" }
  ]);

  const addStudent = (newStudent) => {
    const maxId = students.length > 0 
      ? Math.max(...students.map(s => s.id)) 
      : 0;
    setStudents([...students, { ...newStudent, id: maxId + 1 }]);
  };

  const updateStudent = (updatedStudent) => {
    setStudents(students.map(s => s.id === updatedStudent.id ? updatedStudent : s));
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  return (
    <Router>
      {/* Replaced inline layout styles with App.css wrappers */}
      <div className="app-container">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/students" element={<Students students={students} deleteStudent={deleteStudent} />} />
            <Route path="/add-student" element={<AddStudent addStudent={addStudent} />} />
            <Route path="/edit-student/:id" element={<EditStudent students={students} updateStudent={updateStudent} />} />
            <Route path="/student/:id" element={<StudentDetail students={students} />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;