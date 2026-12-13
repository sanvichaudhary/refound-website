import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, FileText, Mail, MapPin, Pencil, Trash2 } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import { useReFound } from '../context/ReFoundContext';
import { CATEGORIES, ITEM_STATUSES, LOCATIONS } from '../data/demoData';

const TABS = [
  { id: 'lost', label: 'My Lost Reports' },
  { id: 'found', label: 'My Found Listings' },
  { id: 'contacts', label: 'Contact Requests' },
  { id: 'claims', label: 'Claim Requests' },
];

function formatDate(value) {
  if (!value) return 'Date not provided';
  return new Date(`${value}T00:00:00`).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export default function MyReportsPage() {
  const {
    foundItems,
    lostReports,
    contactRequests,
    claims,
    updateFoundItem,
    deleteFoundItem,
    updateLostReport,
    deleteLostReport,
    deleteContactRequest,
  } = useReFound();
  const [activeTab, setActiveTab] = useState('lost');
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState(null);
  const [formError, setFormError] = useState('');
  const [savedMessage, setSavedMessage] = useState('');

  const myFoundItems = foundItems.filter((item) => item.ownerOwned);
  const myLostReports = lostReports.filter((report) => report.ownerOwned);
  const counts = {
    lost: myLostReports.length,
    found: myFoundItems.length,
    contacts: contactRequests.length,
    claims: claims.length,
  };

  function beginEdit(kind, record) {
    setEditing({ kind, id: record.id });
    setDraft({
      name: record.name,
      category: record.category,
      description: record.description,
      location: record.location,
      date: record.date,
      time: record.time || '',
      status: record.status,
    });
    setFormError('');
  }

  function saveEdit(event) {
    event.preventDefault();
    if (!draft.name.trim() || !draft.description.trim() || !draft.location || !draft.date) {
      setFormError('Complete the item name, description, location, and date before saving.');
      return;
    }

    const update = {
      ...draft,
      name: draft.name.trim(),
      description: draft.description.trim(),
    };
    if (editing.kind === 'found') {
      updateFoundItem(editing.id, update);
    } else {
      updateLostReport(editing.id, update);
    }
    setEditing(null);
    setDraft(null);
    setSavedMessage('Your report was updated.');
  }

  function removeRecord(kind, record) {
    if (!window.confirm(`Delete your ${kind === 'found' ? 'found listing' : 'lost report'} for “${record.name}”?`)) {
      return;
    }
    if (kind === 'found') {
      deleteFoundItem(record.id);
    } else {
      deleteLostReport(record.id);
    }
    setSavedMessage('Your report was deleted.');
  }

  function renderRecord(record, kind) {
    return (
      <article className="card report-entry" key={record.id}>
        {record.image ? (
          <img className="report-entry-image" src={record.image} alt="" />
        ) : (
          <div className="report-entry-image report-entry-image-empty" aria-hidden="true">
            <FileText size={24} />
          </div>
        )}
        <div className="report-entry-body">
          <div className="report-entry-heading">
            <div>
              <h3>{record.name}</h3>
              <div className="report-entry-badges">
                <StatusBadge status={record.status} />
                {record.isDemo && <span className="badge badge-demo">Demo Data</span>}
              </div>
            </div>
          </div>
          <p className="report-entry-description">{record.description}</p>
          <div className="report-entry-meta">
            <span><MapPin size={14} /> {record.location}</span>
            <span><CalendarDays size={14} /> {formatDate(record.date)}</span>
            <span>{record.category}{record.time ? ` · ${record.time}` : ''}</span>
          </div>
        </div>
        <div className="report-entry-actions">
          {kind === 'found' && (
            <Link to={`/item/${record.id}`} className="btn btn-outline btn-sm">
              View Details
            </Link>
          )}
          <button type="button" className="btn btn-outline btn-sm" onClick={() => beginEdit(kind, record)}>
            <Pencil size={14} /> Edit
          </button>
          <button type="button" className="btn btn-danger btn-sm" onClick={() => removeRecord(kind, record)}>
            <Trash2 size={14} /> Delete
          </button>
        </div>
      </article>
    );
  }

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <h1>My Reports</h1>
          <p>Review and manage your lost reports, found listings, and demo contact requests.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="notice-box notice-blue" style={{ marginBottom: 20 }}>
            <FileText size={18} style={{ flexShrink: 0 }} />
            <span>
              This prototype stores reports in this browser only. Demo records are labeled and can be reset from Profile.
            </span>
          </div>

          {savedMessage && (
            <div className="notice-box notice-success" role="status" style={{ marginBottom: 18 }}>
              {savedMessage}
              <button type="button" className="notice-dismiss" onClick={() => setSavedMessage('')}>
                Dismiss
              </button>
            </div>
          )}

          <div className="tabs-row" role="tablist" aria-label="Report categories">
            {TABS.map((tab) => (
              <button
                type="button"
                key={tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`tab-btn${activeTab === tab.id ? ' active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label} <span className="tab-count">{counts[tab.id]}</span>
              </button>
            ))}
          </div>

          {activeTab === 'lost' && (
            myLostReports.length ? (
              <div className="report-list">{myLostReports.map((record) => renderRecord(record, 'lost'))}</div>
            ) : (
              <div className="card empty-state">
                <FileText size={34} color="#94A3B8" />
                <h2>No lost reports yet</h2>
                <p>When you report a missing item, it will appear here.</p>
                <Link to="/report-lost" className="btn btn-primary">Report a Lost Item</Link>
              </div>
            )
          )}

          {activeTab === 'found' && (
            myFoundItems.length ? (
              <div className="report-list">{myFoundItems.map((record) => renderRecord(record, 'found'))}</div>
            ) : (
              <div className="card empty-state">
                <FileText size={34} color="#94A3B8" />
                <h2>No found listings yet</h2>
                <p>Items you upload will be listed here and in Browse Found Items.</p>
                <Link to="/upload-found" className="btn btn-teal">Upload a Found Item</Link>
              </div>
            )
          )}

          {activeTab === 'contacts' && (
            contactRequests.length ? (
              <div className="report-list">
                {contactRequests.map((request) => (
                  <article className="card request-entry" key={request.id}>
                    <div className="request-entry-heading">
                      <div>
                        <h3>{request.itemName}</h3>
                        <p>{formatDate(request.createdAt)} · {request.status}</p>
                      </div>
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteContactRequest(request.id)}
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                    <p className="request-entry-message">{request.message}</p>
                    <p className="request-entry-private"><Mail size={14} /> Your contact email is private to this local demo.</p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="card empty-state">
                <Mail size={34} color="#94A3B8" />
                <h2>No contact requests yet</h2>
                <p>Contact a finder from an available item’s details page to see your request here.</p>
                <Link to="/browse" className="btn btn-primary">Browse Found Items</Link>
              </div>
            )
          )}

          {activeTab === 'claims' && (
            claims.length ? (
              <div className="report-list">
                {claims.map((claim) => (
                  <article className="card request-entry" key={claim.id}>
                    <div className="request-entry-heading">
                      <div>
                        <h3>{claim.itemName}</h3>
                        <p>{formatDate(claim.createdAt)} · {claim.status}</p>
                      </div>
                      <span className="badge badge-claimed">Pending verification</span>
                    </div>
                    <p className="request-entry-message">
                      Ownership details submitted. The finder or authorized staff must verify the claim before handover.
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <div className="card empty-state">
                <FileText size={34} color="#94A3B8" />
                <h2>No claim requests yet</h2>
                <p>Submit a claim from an item details page. Claims remain pending until verified.</p>
                <Link to="/browse" className="btn btn-primary">Browse Found Items</Link>
              </div>
            )
          )}
        </div>
      </section>

      {editing && draft && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            setEditing(null);
            setDraft(null);
          }
        }}>
          <form className="modal-card edit-report-form" onSubmit={saveEdit}>
            <h2>Edit {editing.kind === 'found' ? 'found listing' : 'lost report'}</h2>
            <p className="form-help">Changes are saved to this browser’s LocalStorage.</p>
            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="edit-name">Item name</label>
                <input
                  id="edit-name"
                  className="input"
                  required
                  value={draft.name}
                  onChange={(event) => setDraft({ ...draft, name: event.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="edit-category">Category</label>
                <select
                  id="edit-category"
                  className="select"
                  value={draft.category}
                  onChange={(event) => setDraft({ ...draft, category: event.target.value })}
                >
                  {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="edit-location">Location</label>
                <select
                  id="edit-location"
                  className="select"
                  value={draft.location}
                  onChange={(event) => setDraft({ ...draft, location: event.target.value })}
                >
                  {LOCATIONS.map((location) => <option key={location}>{location}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="edit-date">Date</label>
                <input
                  id="edit-date"
                  className="input"
                  type="date"
                  required
                  value={draft.date}
                  onChange={(event) => setDraft({ ...draft, date: event.target.value })}
                />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="edit-description">Description</label>
              <textarea
                id="edit-description"
                className="textarea"
                minLength={8}
                required
                value={draft.description}
                onChange={(event) => setDraft({ ...draft, description: event.target.value })}
              />
            </div>
            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="edit-time">Approximate time</label>
                <input
                  id="edit-time"
                  className="input"
                  value={draft.time}
                  onChange={(event) => setDraft({ ...draft, time: event.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="edit-status">Status</label>
                <select
                  id="edit-status"
                  className="select"
                  value={draft.status}
                  onChange={(event) => setDraft({ ...draft, status: event.target.value })}
                >
                  {ITEM_STATUSES.map((status) => <option key={status}>{status}</option>)}
                </select>
              </div>
            </div>
            {formError && <p className="form-error" role="alert">{formError}</p>}
            <div className="details-actions">
              <button type="submit" className="btn btn-primary">Save Changes</button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setEditing(null);
                  setDraft(null);
                }}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
