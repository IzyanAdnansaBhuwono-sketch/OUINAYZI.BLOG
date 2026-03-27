import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Telescope } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/articles', label: 'Articles' },
    { path: '/astrophotography', label: 'Astrophotography' },
  ];

  return (
    <nav className="glass-panel" style={{
      position: 'sticky', top: '1rem', zIndex: 100, margin: '1rem auto', maxWidth: '1200px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem'
    }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 800, color: 'white' }}>
        <Telescope size={28} color="var(--accent-purple)" />
        <span>Ouinayzi<span style={{ color: 'var(--accent-blue)' }}>.blog</span></span>
      </Link>
      <div style={{ display: 'flex', gap: '2rem' }}>
        {navLinks.map((link) => (
          <Link 
            key={link.path} 
            to={link.path}
            style={{
              color: location.pathname === link.path ? 'white' : 'var(--text-muted)',
              fontWeight: location.pathname === link.path ? 600 : 400,
              borderBottom: location.pathname === link.path ? '2px solid var(--accent-blue)' : '2px solid transparent',
              paddingBottom: '0.25rem',
              transition: 'all 0.2s'
            }}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
