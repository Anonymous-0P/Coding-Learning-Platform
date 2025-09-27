import React from 'react';
import '../styles/navbar.css';

const Navbar = ({ toggleDarkMode, darkMode }) => {
  return (
    <nav className={darkMode ? 'navbar dark' : 'navbar light'}>
      <h1>Learning Hub</h1>
      <button onClick={toggleDarkMode}>
        {darkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
    </nav>
  );
};

export default Navbar;
