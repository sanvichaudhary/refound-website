import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Compass, Menu, X, UserCircle2 } from 'lucide-react';
import { useReFound } from '../context/ReFoundContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/browse', label: 'Browse Items' },
  { to: '/report-lost', label: 'Report Lost' },
  { to: '/upload-found', label: 'Upload Found' },
  { to: '/my-reports', label: 'My Reports' },
  { to: '/about', label: 'How It Works' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { profile, setProfileModalOpen } = useReFound();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand-link" onClick={() => setMobileOpen(false)}>
          <div className="brand-mark">
            <Compass size={21} />
          </div>
          <div className="brand-text">
            <span className="brand-title">ReFound</span>
            <span className="brand-sub">Lost Once. Found Again.</span>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="profile-btn"
            onClick={() => setProfileModalOpen(true)}
          >
            <UserCircle2 size={18} color="#2563EB" />
            <span>{profile.name.split(' ')[0]} (Profile)</span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className={`mobile-drawer${mobileOpen ? ' open' : ''}`}>
        {NAV_LINKS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </header>
  );
}
