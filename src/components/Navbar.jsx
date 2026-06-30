import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="custom-navbar">
      <div className="navbar-container">
        <Link to="/" className="brand-logo">SMS</Link>
        <div className="nav-links">
          <Link to="/" className="nav-item">Home</Link>
          <Link to="/students" className="nav-item">Student List</Link>
          <Link to="/add-student" className="nav-item">Add Student</Link>
          <Link to="/about" className="nav-item">About</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;