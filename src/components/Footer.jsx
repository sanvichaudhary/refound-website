import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div className="brand-mark" style={{ width: 34, height: 34 }}>
                <Compass size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 800, color: '#FFFFFF', fontSize: '1.1rem' }}>ReFound</div>
                <div style={{ fontSize: '0.78rem', color: '#94A3B8' }}>
                  Lost Once. Found Again.
                </div>
              </div>
            </div>
            <p style={{ fontSize: '0.88rem', color: '#94A3B8', maxWidth: 360 }}>
              A centralized campus Lost &amp; Found platform connecting students who lose
              belongings with students who find them.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <div className="footer-links">
              <Link to="/">Home</Link>
              <Link to="/browse">Browse Found Items</Link>
              <Link to="/report-lost">Report Lost Item</Link>
              <Link to="/upload-found">Upload Found Item</Link>
            </div>
          </div>

          <div>
            <h4>Account &amp; Info</h4>
            <div className="footer-links">
              <Link to="/my-reports">My Reports Dashboard</Link>
              <Link to="/about">About &amp; How It Works</Link>
            </div>
            <div
              style={{
                marginTop: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.8rem',
                color: '#14B8A6',
              }}
            >
              <ShieldCheck size={15} />
              <span>Protected contact • Ownership verified before return</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>ReFound — Design Thinking University Project Prototype</span>
          <span>Sample listings &amp; metrics shown are demonstration data persisted in LocalStorage.</span>
        </div>
      </div>
    </footer>
  );
}
