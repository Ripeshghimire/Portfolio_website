import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useSiteData } from '../context/SiteContext';

export default function Navbar() {
  const { profile } = useSiteData();
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <nav className="navbar">
      <div className="container">
        <Link to="/" className="nav-logo">{profile?.name ?? 'Ripesh Ghimire'}</Link>
        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Home</NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>About</NavLink>
          <NavLink to="/projects" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Projects</NavLink>
          <NavLink to="/writing" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>Writing</NavLink>
          <button className="theme-toggle" onClick={() => setTheme(t => t === 'light' ? 'dark' : 'light')} aria-label="Toggle theme">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </div>
      </div>
    </nav>
  );
}
