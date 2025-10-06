import React from 'react';
import { Link } from 'react-router-dom';
import './Menu.css';  


const Menu = () => (
  <nav>
    <ul style={{ display: 'flex', gap: '20px', listStyle: 'none' }}>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/add">Add Movie</Link></li>
    </ul>
  </nav>
);

export default Menu;
