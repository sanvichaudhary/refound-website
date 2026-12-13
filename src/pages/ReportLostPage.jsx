import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, FileWarning, Lock } from 'lucide-react';
import { CATEGORIES, LOCATIONS } from '../data/demoData';
import { useReFound } from '../context/ReFoundContext';
import ImageUploadField from '../components/ImageUploadField';

export default function ReportLostPage() {
  const { addLostReport, profile } = useReFound();
  const today = new Date().toISOString().slice(0, 10);

  const [form, setForm] = useState({
    name: '',
    category: 'Accessories',
    description: '',
    location: 'Academic Block',
    date: today,
    time: '',
    image: '',
    contactEmail: profile.email || '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter the item name.';
    if (!form.category) next.category = 'Please select a category.';
    if (form.description.trim().length < 8) {
      next.description = 'Please enter a short description (at least 8 characters).';
    }
    if (!form.location) next.location = 'Please select the last seen location.';
    if (!form.date) next.date = 'Please select the date lost.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail.trim())) {
      next.contactEmail = 'Please enter a valid contact email.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    const saved = addLostReport(form);
    setSubmitted(saved);
    setForm({
      name: '',
      category: 'Accessories',
      description: '',
      location: 'Academic Block',
      date: today,
      time: '',
      image: '',
      contactEmail: profile.email || '',
    });
  }

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <h1>Report a Lost Item</h1>
          <p>
            Log details of your missing belonging so it is saved in your dashboard and ready if
            matched.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 28 }}>
        <div className="container form-layout">
          <form className="card form-card" onSubmit={handleSubmit} noValidate>
            {submitted && (
              <div className="notice-box notice-success" style={{ marginBottom: 20 }}>
                <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Lost report saved!</strong> “{submitted.name}” has been added to{' '}
                  <Link to="/my-reports" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                    My Reports
                  </Link>{' '}
                  with status <strong>Reported</strong>.
                </div>
              </div>
            )}

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">
                  Item Name <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <input
                  className="input"
                  placeholder="e.g., Black Umbrella"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                {errors.name && <span className="form-error">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">
                  Category <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <select
                  className="select"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                {errors.category && <span className="form-error">{errors.category}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                Description <span style={{ color: '#DC2626' }}>*</span>
              </label>
              <textarea
                className="textarea"
                placeholder="Color, brand, stickers, or any identifying marks..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
              {errors.description && <span className="form-error">{errors.description}</span>}
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">
                  Last Seen Location <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <select
                  className="select"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Date Lost <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <input
                  className="input"
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                />
                {errors.date && <span className="form-error">{errors.date}</span>}
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Approximate Time (Optional)</label>
                <input
                  className="input"
                  placeholder="e.g., 11:30 AM"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Contact Email <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <input
                  className="input"
                  type="email"
                  placeholder="student@campus.edu"
                  value={form.contactEmail}
                  onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                />
                {errors.contactEmail && <span className="form-error">{errors.contactEmail}</span>}
              </div>
            </div>

            <ImageUploadField
              label="Item Photograph (Optional)"
              value={form.image}
              onChange={(img) => setForm({ ...form, image: img })}
            />

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Submit Lost Report
            </button>
          </form>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card" style={{ padding: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <FileWarning size={20} color="#2563EB" />
                <h3 style={{ fontSize: '1.05rem' }}>Before Submitting</h3>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--muted)', marginBottom: 14 }}>
                Someone may have already uploaded your belonging! Check the centralized found
                listings first.
              </p>
              <Link to="/browse" className="btn btn-outline btn-sm" style={{ width: '100%' }}>
                Search Found Items First
              </Link>
            </div>

            <div className="notice-box notice-teal">
              <Lock size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                Your email is saved only in your browser LocalStorage for this prototype and is not
                displayed publicly.
              </span>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
