import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_PAGES = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, padding: scrolled ? '0.5rem 0' : '0.9rem 0', background: scrolled ? 'rgba(20,20,20,0.97)' : 'rgba(20,20,20,0.85)', backdropFilter: 'blur(16px)', borderBottom: scrolled ? '1px solid rgba(59,174,232,0.12)' : 'none', transition: 'all 0.35s ease' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo — bigger */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center' }}>
          <img src="/images/logo.jpeg" alt="NEOS Automotive Transformation and Engineering" style={{ height: '52px', width: 'auto', borderRadius: '8px', transition: 'transform 0.3s ease' }}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }} className="desktop-nav">
          {['About', 'Services', 'Gallery'].map(name => (
            <Link key={name} to={`/${name.toLowerCase()}`} style={{ fontSize: '0.9rem', fontWeight: 500, padding: '0.5rem 0.85rem', borderRadius: '8px', color: location.pathname === `/${name.toLowerCase()}` ? 'var(--accent-blue)' : 'var(--text-secondary)', transition: 'color 0.25s ease' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
              onMouseLeave={e => e.currentTarget.style.color = location.pathname === `/${name.toLowerCase()}` ? 'var(--accent-blue)' : 'var(--text-secondary)'}>
              {name}
            </Link>
          ))}
          <Link to="/contact" className="btn-primary" style={{ marginLeft: '0.5rem', padding: '0.6rem 1.4rem', fontSize: '0.85rem' }}>Get a Quote</Link>
        </div>

        {/* Mobile Hamburger */}
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'none', border: '1px solid var(--border)', borderRadius: '8px', padding: '0.5rem', cursor: 'pointer', color: 'var(--text-primary)', display: 'none' }}>
          {menuOpen ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ background: '#1a1a1a', borderTop: '1px solid var(--border)', padding: '1.25rem', animation: 'fadeInUp 0.25s ease' }}>
          {NAV_PAGES.map(page => (
            <Link key={page.path} to={page.path} style={{ display: 'block', padding: '0.85rem 1rem', fontSize: '1rem', color: location.pathname === page.path ? 'var(--accent-blue)' : 'var(--text-primary)', fontWeight: location.pathname === page.path ? 600 : 400, borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              {page.label}
            </Link>
          ))}
          <Link to="/contact" className="btn-primary" style={{ marginTop: '1rem', width: '100%', justifyContent: 'center' }}>Get a Quote</Link>
        </div>
      )}
      <style>{`@media (max-width: 768px) { .desktop-nav { display: none !important; } .mobile-menu-btn { display: flex !important; } }`}</style>
    </nav>
  );
}
