import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, FilePlus2, Search, ShieldCheck } from 'lucide-react';

const STEPS = [
  {
    number: '01',
    icon: FilePlus2,
    title: 'Finder uploads a found item',
    description: 'Add a photo, a few identifying details, and where the item was found.',
  },
  {
    number: '02',
    icon: Search,
    title: 'Owner searches and identifies it',
    description: 'Browse one central listing and narrow results by item, category, or location.',
  },
  {
    number: '03',
    icon: ShieldCheck,
    title: 'Both coordinate a safe return',
    description: 'Send a protected request and verify a private identifying detail before handover.',
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Campus Lost &amp; Found Prototype</span>
          <h1>One place to bring lost items and their owners together.</h1>
          <p>
            ReFound replaces scattered messages and room-to-room searching with a searchable,
            photo-based campus lost-and-found workflow.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2 className="section-title">How ReFound works</h2>
              <p className="section-sub">A simple process for both finders and owners.</p>
            </div>
          </div>

          <div className="steps-grid">
            {STEPS.map(({ number, icon: Icon, title, description }) => (
              <article className="card step-card" key={number}>
                <div className="about-step-heading">
                  <span className="step-num">{number}</span>
                  <Icon size={22} color="#2563EB" />
                </div>
                <h3 className="about-step-title">{title}</h3>
                <p className="about-step-description">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section about-safety-section">
        <div className="container about-safety-grid">
          <div>
            <span className="eyebrow">Privacy and safe handover</span>
            <h2 className="section-title">Contact details stay private.</h2>
            <p className="section-sub">
              This frontend prototype stores demo records in your browser’s LocalStorage. It does
              not send messages or personal information to a real campus service.
            </p>
          </div>
          <div className="card about-safety-card">
            <p><CheckCircle2 size={18} /> Contact details are not shown on public listings.</p>
            <p><CheckCircle2 size={18} /> Claim requests stay pending until ownership is verified.</p>
            <p><CheckCircle2 size={18} /> Sample listings are labeled as demonstration data.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container about-cta">
          <div>
            <h2>Ready to find or report an item?</h2>
            <p>Search the demo listings or add a report to try the workflow.</p>
          </div>
          <div className="hero-ctas">
            <Link to="/browse" className="btn btn-primary">
              Browse Items <ArrowRight size={16} />
            </Link>
            <Link to="/report-lost" className="btn btn-outline">Report a Lost Item</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
