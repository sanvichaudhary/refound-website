import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  FileCheck2,
  LockKeyhole,
  Mail,
  MapPin,
  Tag,
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { useReFound } from '../context/ReFoundContext';

function formatDate(value) {
  if (!value) return 'Date not provided';
  return new Date(`${value}T00:00:00`).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function ItemDetailsPage() {
  const { itemId } = useParams();
  const { foundItems, profile, submitContactRequest, submitClaimRequest } = useReFound();
  const item = foundItems.find((entry) => entry.id === itemId);
  const [activeForm, setActiveForm] = useState('');
  const [contactEmail, setContactEmail] = useState(profile.email || '');
  const [contactMessage, setContactMessage] = useState('');
  const [claimEmail, setClaimEmail] = useState(profile.email || '');
  const [proofDetails, setProofDetails] = useState('');
  const [studentIdHint, setStudentIdHint] = useState('');
  const [notice, setNotice] = useState('');

  if (!item) {
    return (
      <section className="section">
        <div className="container card empty-state">
          <h1>Item not found</h1>
          <p style={{ color: 'var(--muted)' }}>
            This listing may have been removed or reset from the demo data.
          </p>
          <Link to="/browse" className="btn btn-primary">
            Browse Found Items
          </Link>
        </div>
      </section>
    );
  }

  const isAvailable = item.status === 'Found';

  function handleContactSubmit(event) {
    event.preventDefault();
    submitContactRequest({
      itemId: item.id,
      itemName: item.name,
      senderEmail: contactEmail,
      message: contactMessage,
    });
    setActiveForm('');
    setContactMessage('');
    setNotice('Your protected contact request was saved in My Reports.');
  }

  function handleClaimSubmit(event) {
    event.preventDefault();
    submitClaimRequest({
      itemId: item.id,
      itemName: item.name,
      claimantEmail: claimEmail,
      proofDetails,
      studentIdHint,
    });
    setActiveForm('');
    setProofDetails('');
    setStudentIdHint('');
    setNotice('Your claim was submitted for verification. The item has not been approved or handed over.');
  }

  return (
    <section className="section">
      <div className="container">
        <Link to="/browse" className="back-link">
          <ArrowLeft size={16} /> Back to found items
        </Link>

        {notice && (
          <div className="notice-box notice-success" role="status" style={{ margin: '18px 0' }}>
            <CheckCircle2 size={19} style={{ flexShrink: 0 }} />
            <span>{notice}</span>
          </div>
        )}

        <div className="details-grid">
          <div className="details-photo">
            <img src={item.image} alt={item.name} />
            {item.isDemo && <span className="badge badge-demo details-demo-badge">Demo Data</span>}
          </div>

          <div className="card details-panel">
            <div className="details-title-row">
              <div>
                <p className="eyebrow">Found item listing</p>
                <h1>{item.name}</h1>
              </div>
              <StatusBadge status={item.status} />
            </div>

            <p className="details-description">{item.description}</p>

            <div className="details-meta">
              <div className="meta-row">
                <Tag size={17} color="#2563EB" />
                <span>{item.category}</span>
              </div>
              <div className="meta-row">
                <MapPin size={17} color="#14B8A6" />
                <span>{item.location}</span>
              </div>
              <div className="meta-row">
                <CalendarDays size={17} color="#64748B" />
                <span>{formatDate(item.date)}{item.time ? ` · ${item.time}` : ''}</span>
              </div>
            </div>

            <div className="notice-box notice-teal">
              <LockKeyhole size={18} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                The finder’s email is private. Contact requests are stored locally for this demo.
              </span>
            </div>

            {isAvailable ? (
              <div className="details-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setNotice('');
                    setActiveForm(activeForm === 'contact' ? '' : 'contact');
                  }}
                >
                  <Mail size={17} /> Contact Finder
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setNotice('');
                    setActiveForm(activeForm === 'claim' ? '' : 'claim');
                  }}
                >
                  <FileCheck2 size={17} /> Claim This Item
                </button>
              </div>
            ) : (
              <div className="notice-box notice-amber">
                This item is {item.status.toLowerCase()}; contact and claim requests are unavailable.
              </div>
            )}

            {activeForm === 'contact' && (
              <form className="card request-form" onSubmit={handleContactSubmit}>
                <h2>Send a protected contact request</h2>
                <p className="form-help">
                  Your email is shared only inside this local prototype request, not on the public listing.
                </p>
                <label className="form-label" htmlFor="contact-email">Your contact email</label>
                <input
                  id="contact-email"
                  className="input"
                  type="email"
                  autoComplete="email"
                  required
                  value={contactEmail}
                  onChange={(event) => setContactEmail(event.target.value)}
                />
                <label className="form-label" htmlFor="contact-message">Message to the finder</label>
                <textarea
                  id="contact-message"
                  className="textarea"
                  minLength={8}
                  required
                  value={contactMessage}
                  onChange={(event) => setContactMessage(event.target.value)}
                  placeholder="Describe a detail that helps identify the item."
                />
                <div className="details-actions">
                  <button type="submit" className="btn btn-primary">Send Request</button>
                  <button type="button" className="btn btn-outline" onClick={() => setActiveForm('')}>
                    Cancel
                  </button>
                </div>
              </form>
            )}

            {activeForm === 'claim' && (
              <form className="card request-form" onSubmit={handleClaimSubmit}>
                <h2>Request to claim this item</h2>
                <p className="form-help">
                  Share a private identifying detail. The finder or campus staff must verify ownership before handover.
                </p>
                <label className="form-label" htmlFor="claim-email">Your contact email</label>
                <input
                  id="claim-email"
                  className="input"
                  type="email"
                  autoComplete="email"
                  required
                  value={claimEmail}
                  onChange={(event) => setClaimEmail(event.target.value)}
                />
                <label className="form-label" htmlFor="claim-proof">Private proof of ownership</label>
                <textarea
                  id="claim-proof"
                  className="textarea"
                  minLength={8}
                  required
                  value={proofDetails}
                  onChange={(event) => setProofDetails(event.target.value)}
                  placeholder="For example, describe a hidden mark or something inside the item."
                />
                <label className="form-label" htmlFor="claim-student-id">Student ID hint (optional)</label>
                <input
                  id="claim-student-id"
                  className="input"
                  value={studentIdHint}
                  onChange={(event) => setStudentIdHint(event.target.value)}
                  placeholder="Do not enter a full ID number."
                />
                <div className="details-actions">
                  <button type="submit" className="btn btn-primary">Submit for Verification</button>
                  <button type="button" className="btn btn-outline" onClick={() => setActiveForm('')}>
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <p className="finder-note">
              Listed by {item.finderAlias || 'Campus finder'}
              {item.ownerOwned ? ' · Your listing' : ''}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
