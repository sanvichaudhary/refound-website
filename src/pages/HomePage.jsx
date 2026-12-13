import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Upload,
  ShieldCheck,
  Laptop,
  CreditCard,
  PenTool,
  GlassWater,
  Briefcase,
  BookOpen,
  KeyRound,
  Package,
  ArrowRight,
  Lock,
  CheckCircle2,
} from 'lucide-react';
import { useReFound } from '../context/ReFoundContext';
import { CATEGORIES } from '../data/demoData';
import ItemCard from '../components/ItemCard';

const CATEGORY_ICONS = {
  Electronics: Laptop,
  'ID Cards': CreditCard,
  Stationery: PenTool,
  'Water Bottles': GlassWater,
  Accessories: Briefcase,
  Books: BookOpen,
  Keys: KeyRound,
  Other: Package,
};

export default function HomePage() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { foundItems, lostReports } = useReFound();

  const recentItems = [...foundItems]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);

  function handleSearch(e) {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/browse?q=${encodeURIComponent(trimmed)}` : '/browse');
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="hero-pill">
              <ShieldCheck size={15} />
              <span>Campus Lost &amp; Found • Design Thinking Prototype</span>
            </div>

            <h1 className="hero-title">Lost Something on Campus?</h1>
            <p className="hero-sub">
              Your missing belongings might already be found. Discover, connect and get them
              back with ReFound.
            </p>

            <form className="hero-search" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search by item name (e.g., bottle, ID card, charger)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search lost or found items"
              />
              <button type="submit" className="btn btn-primary">
                <Search size={17} /> Search
              </button>
            </form>

            <div className="hero-ctas">
              <Link to="/browse" className="btn btn-primary">
                <Search size={17} /> Find My Item
              </Link>
              <Link to="/upload-found" className="btn btn-teal">
                <Upload size={17} /> Report a Found Item
              </Link>
            </div>
          </div>

          {/* Interactive Hero Website Visual */}
          <div className="hero-visual">
            <div className="visual-header">
              <div>
                <div style={{ fontWeight: 800, color: 'var(--navy)', fontSize: '0.95rem' }}>
                  Live Campus Feed Preview
                </div>
                <div style={{ fontSize: '0.76rem', color: 'var(--muted)' }}>
                  Sample demonstration listings • Click any item
                </div>
              </div>
              <span className="badge badge-demo">Demo Data</span>
            </div>

            <div className="visual-grid">
              {recentItems.slice(0, 4).map((item) => (
                <Link key={item.id} to={`/item/${item.id}`} className="mini-preview-card">
                  <div className="mini-preview-img">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '0.86rem', color: 'var(--navy)' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>
                    {item.location}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Category Cards */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Browse by Category</h2>
              <p className="section-sub">Jump directly to commonly misplaced campus belongings.</p>
            </div>
            <Link to="/browse" className="btn btn-outline btn-sm">
              All Categories <ArrowRight size={15} />
            </Link>
          </div>

          <div className="categories-grid">
            {CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat] || Package;
              const count = foundItems.filter((i) => i.category === cat).length;
              return (
                <Link
                  key={cat}
                  to={`/browse?category=${encodeURIComponent(cat)}`}
                  className="card category-card"
                >
                  <div className="cat-icon">
                    <Icon size={21} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.96rem', color: 'var(--navy)' }}>
                      {cat}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                      {count} demo {count === 1 ? 'item' : 'items'}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recently Found Items */}
      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">Recently Found Items</h2>
              <p className="section-sub">
                Centralized listings uploaded by finders (demonstration records).
              </p>
            </div>
            <Link to="/browse" className="btn btn-primary btn-sm">
              View All Found Items <ArrowRight size={15} />
            </Link>
          </div>

          <div className="items-grid-4">
            {recentItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section" style={{ background: '#FFFFFF', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">How ReFound Works</h2>
              <p className="section-sub">
                Replacing room-to-room searching with one structured 3-step campus workflow.
              </p>
            </div>
            <Link to="/about" className="btn btn-outline btn-sm">
              Learn More
            </Link>
          </div>

          <div className="steps-grid">
            <div className="card step-card">
              <div className="step-num">1</div>
              <h3 style={{ marginBottom: 8, fontSize: '1.12rem' }}>
                Finder uploads a found item.
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
                Instead of leaving an item behind or unsure where to hand it in, finders post a
                photo, category, and location in under a minute.
              </p>
            </div>

            <div className="card step-card">
              <div className="step-num">2</div>
              <h3 style={{ marginBottom: 8, fontSize: '1.12rem' }}>
                Owner searches and identifies their belonging.
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
                Owners filter by category, location, and date with photo previews—avoiding stressful
                classroom-to-classroom checks.
              </p>
            </div>

            <div className="card step-card">
              <div className="step-num">3</div>
              <h3 style={{ marginBottom: 8, fontSize: '1.12rem' }}>
                Both coordinate a safe return.
              </h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.92rem' }}>
                Owners send a protected contact request and confirm unique item details before
                handover.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust, Safety & Demo Metrics */}
      <section className="section">
        <div className="container">
          <div className="trust-banner">
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  background: 'rgba(20, 184, 166, 0.16)',
                  color: '#5EEAD4',
                  padding: '5px 12px',
                  borderRadius: 999,
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  marginBottom: 12,
                }}
              >
                <Lock size={14} /> Privacy-First Campus Trust
              </div>
              <h2>Built for Student Privacy &amp; Verified Handover</h2>
              <p style={{ color: '#CBD5E1', fontSize: '0.95rem', marginBottom: 14 }}>
                Personal emails and phone numbers are never shown publicly. Claims require
                identifying details verified by the finder or authorized campus staff before return.
              </p>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', fontSize: '0.84rem', color: '#E2E8F0' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={15} color="#14B8A6" /> Protected contact requests
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <CheckCircle2 size={15} color="#14B8A6" /> Manual ownership confirmation
                </span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.76rem', color: '#94A3B8', marginBottom: 10, textAlign: 'right' }}>
                Demo Prototype Counters (Sample Data Only)
              </div>
              <div className="demo-stats-grid">
                <div className="demo-stat-box">
                  <div className="demo-stat-val">{foundItems.length}</div>
                  <div className="demo-stat-lbl">Demo Found Listings</div>
                </div>
                <div className="demo-stat-box">
                  <div className="demo-stat-val">{lostReports.length}</div>
                  <div className="demo-stat-lbl">Demo Lost Reports</div>
                </div>
                <div className="demo-stat-box">
                  <div className="demo-stat-val">
                    {foundItems.filter((i) => i.status === 'Returned').length}
                  </div>
                  <div className="demo-stat-lbl">Demo Returned</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
