import React from 'react';
import { Link } from 'react-router-dom';
import './NavBar.css';

const NavBar = () => (
  <nav className="navbar glass">
    <ul className="nav-list">
      <li><Link to="/" className="nav-link">Home</Link></li>
      <li><Link to="/admin" className="nav-link">Admin</Link></li>
    </ul>
  </nav>
);

export default NavBar;
