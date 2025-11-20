import React, { useState } from "react";
import { Link } from 'react-router-dom';
import "./Navbar.css";

function Navbar({ isDarkMode, toggleTheme }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/">DS</Link>
      </div>
      <div className="menu-icon" onClick={toggleMenu}>
        <i className={isMenuOpen ? "fas fa-times" : "fas fa-bars"}></i>
      </div>
      <ul className={isMenuOpen ? "navbar-links active" : "navbar-links"}>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/projects">Projects</Link></li>
        <li><Link to="/skills">Skills</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><a href="https://github.com/deependraxx" target="_blank" rel="noopener noreferrer">GitHub</a></li>
      </ul>
      <button onClick={toggleTheme} className="theme-toggle-button">
        {isDarkMode ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
      </button>
    </nav>
  );
}

export default Navbar;
