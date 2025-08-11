import React from 'react';
import './styles.css';

const Navbar = ({ setView }) => {
  return (
    <div className="navbar">
      <button className="nav-button top-button" onClick={() => setView('form')}>
        📝 Register
      </button>
      <button className="nav-button bottom-button" onClick={() => setView('list')}>
        📋 View Registered
      </button>
    </div>
  );
};

export default Navbar;