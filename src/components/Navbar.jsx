import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logoImg from '../assets/logo.png';
import { NAV_LINKS, ENROLL_URL, VOLUNTEER_URL, DONATE_HREF, DONATE_IS_EXTERNAL } from '../siteConfig';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const external = DONATE_IS_EXTERNAL ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return (
    <nav className="navbar">
      <div className="navbar-inner container">
        <Link to="/" className="navbar-logo">
          <img src={logoImg} alt="Samfely logo" className="logo-img" />
          <span className="logo-text">Samfely</span>
        </Link>
        <button className={`navbar-toggle ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation menu" aria-expanded={menuOpen}>
          <span></span><span></span><span></span>
        </button>
        <div className={`navbar-links ${menuOpen ? 'show' : ''}`}>
          {NAV_LINKS.map(link => (
            <Link key={link.to} to={link.to} className={`navbar-link ${location.pathname === link.to ? 'active' : ''}`} onClick={() => setMenuOpen(false)}>{link.label}</Link>
          ))}
          <div className="navbar-cta-group">
            <a href={ENROLL_URL} className="navbar-cta navbar-cta-enroll" target="_blank" rel="noopener noreferrer">Enroll now</a>
            <a href={VOLUNTEER_URL} className="navbar-cta navbar-cta-volunteer" target="_blank" rel="noopener noreferrer">Volunteer here</a>
            <a href={DONATE_HREF} className="navbar-cta navbar-cta-donate" {...external}>Donate</a>
          </div>
        </div>
      </div>
    </nav>
  );
}
