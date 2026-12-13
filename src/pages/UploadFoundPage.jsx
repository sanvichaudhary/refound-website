import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, Sparkles } from 'lucide-react';
import { CATEGORIES, LOCATIONS, makeSamplePhoto } from '../data/demoData';
import { useReFound } from '../context/ReFoundContext';
import ImageUploadField from '../components/ImageUploadField';

export default function UploadFoundPage() {
  const { addFoundItem, profile } = useReFound();
  const today = new Date().toISOString().slice(0, 10);

  const [form, setForm] = useState({
    name: '',
    category: 'Electronics',
    description: '',
    location: 'Library',
    date: today,
    time: '',
    image: '',
    contactEmail: profile.email || '',
  });
  const [errors, setErrors] = useState({});
  const [createdItem, setCreatedItem] = useState(null);

  function validate() {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter the found item name.';
    if (!form.category) next.category = 'Please choose a category.';
    if (form.description.trim().length < 8) {
      next.description = 'Please describe the item briefly (at least 8 characters).';
    }
    if (!form.location) next.location = 'Please select where you found the item.';
    if (!form.date) next.date = 'Please select the date found.';
    if (!form.image) {
      next.image = 'Please upload a photo (or click "Use sample photo" below for demo testing).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail.trim())) {
      next.contactEmail = 'Please provide a valid email address.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    const saved = addFoundItem(form);
    setCreatedItem(saved);
    setForm({
      name: '',
      category: 'Electronics',
      description: '',
      location: 'Library',
      date: today,
      time: '',
      image: '',
      contactEmail: profile.email || '',
    });
  }

  function applySamplePhoto() {
    const sample = makeSamplePhoto(form.name || 'Found Item', '#F0FDFA', '#14B8A6', 'bottle');
    setForm((prev) => ({ ...prev, image: sample }));
    setErrors((prev) => ({ ...prev, image: undefined }));
  }

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <h1>Upload a Found Item</h1>
          <p>
            Found something on campus? Post a photo and location so its owner can identify and
            reclaim it quickly.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 28 }}>
        <div className="container form-layout">
          <form className="card form-card" onSubmit={handleSubmit} noValidate>
            {createdItem && (
              <div className="notice-box notice-success" style={{ marginBottom: 20 }}>
                <CheckCircle2 size={20} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Found item published!</strong> “{createdItem.name}” is now live on{' '}
                  <Link to="/browse" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                    Browse Found Items
                  </Link>{' '}
                  and{' '}
                  <Link
                    to={`/item/${createdItem.id}`}
                    style={{ textDecoration: 'underline', fontWeight: 700 }}
                  >
                    View Item Details
                  </Link>
                  .
                </div>
              </div>
            )}

            <div className="notice-box notice-teal" style={{ marginBottom: 20 }}>
              <Lock size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>Privacy Notice:</strong> Your personal contact details are not publicly
                displayed. Owners reach out through a protected contact request form.
              </span>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">
                  Item Name <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <input
                  className="input"
                  placeholder="e.g., Blue Steel Bottle"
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
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                Description <span style={{ color: '#DC2626' }}>*</span>
              </label>
              <textarea
                className="textarea"
                placeholder="Describe visible details (avoid revealing secret proof so the real owner can verify)..."
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
              {errors.description && <span className="form-error">{errors.description}</span>}
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">
                  Found Location <span style={{ color: '#DC2626' }}>*</span>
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
                  Date Found <span style={{ color: '#DC2626' }}>*</span>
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
                <label className="form-label">Approximate Time</label>
                <input
                  className="input"
                  placeholder="e.g., 02:15 PM"
                  value={form.time}
                  onChange={(e) => setForm({ ...form, time: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">
                  Contact Email (Private) <span style={{ color: '#DC2626' }}>*</span>
                </label>
                <input
                  className="input"
                  type="email"
                  placeholder="finder@campus.edu"
                  value={form.contactEmail}
                  onChange={(e) => setForm({ ...form, contactEmail: e.target.value })}
                />
                {errors.contactEmail && <span className="form-error">{errors.contactEmail}</span>}
              </div>
            </div>

            <ImageUploadField
              label="Upload Photograph"
              required
              value={form.image}
              onChange={(img) => {
                setForm({ ...form, image: img });
                setErrors((prev) => ({ ...prev, image: undefined }));
              }}
              error={errors.image}
            />

            {!form.image && (
              <div style={{ marginBottom: 16 }}>
                <button type="button" className="btn btn-outline btn-sm" onClick={applySamplePhoto}>
                  <Sparkles size={14} /> Use sample item photo (for quick demo)
                </button>
              </div>
            )}

            <button type="submit" className="btn btn-teal" style={{ width: '100%' }}>
              Publish Found Item
            </button>
          </form>

          <aside style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card" style={{ padding: 22 }}>
              <h3 style={{ fontSize: '1.05rem', marginBottom: 10 }}>Why Photo Uploads Help</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                Clear photos let owners recognize their belongings immediately without visiting
                multiple rooms or campus offices.
              </p>
            </div>

            <div className="card" style={{ padding: 22 }}>
              <h3 style={{ fontSize: '1.05rem', marginBottom: 8 }}>Safe Handover Tip</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--muted)', lineHeight: 1.5 }}>
                Ask the claimant to describe a hidden detail (like wallpaper, sticker, or inside
                contents) before handing over the item.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
