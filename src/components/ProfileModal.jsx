import React, { useState } from 'react';
import { User, X, RotateCcw } from 'lucide-react';
import { useReFound } from '../context/ReFoundContext';

export default function ProfileModal() {
  const { profile, setProfile, profileModalOpen, setProfileModalOpen, resetDemoData } =
    useReFound();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [role, setRole] = useState(profile.role);
  const [savedMsg, setSavedMsg] = useState('');

  if (!profileModalOpen) return null;

  function handleSave(e) {
    e.preventDefault();
    setProfile({
      name: name.trim() || 'Campus Student',
      email: email.trim() || 'student.demo@campus.edu',
      role: role.trim() || 'Campus Student',
    });
    setSavedMsg('Demo profile updated in LocalStorage.');
    setTimeout(() => setSavedMsg(''), 2500);
  }

  return (
    <div className="modal-backdrop" onClick={() => setProfileModalOpen(false)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div className="cat-icon" style={{ width: 38, height: 38 }}>
              <User size={18} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.1rem' }}>Student Demo Profile</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--muted)' }}>
                Simulated campus login for prototype testing
              </p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => setProfileModalOpen(false)}
            aria-label="Close profile dialog"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSave}>
          <div className="form-group">
            <label className="form-label">Display Name</label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Campus Email (kept private)</label>
            <input
              className="input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Student Role</label>
            <input
              className="input"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            />
          </div>

          {savedMsg && (
            <div className="notice-box notice-success" style={{ marginBottom: 14 }}>
              <span>{savedMsg}</span>
            </div>
          )}

          <div style={{ display: 'flex', gap: 10, justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => {
                resetDemoData();
                setSavedMsg('Demo data restored to defaults.');
              }}
            >
              <RotateCcw size={14} /> Reset Demo Data
            </button>
            <button type="submit" className="btn btn-primary btn-sm">
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
