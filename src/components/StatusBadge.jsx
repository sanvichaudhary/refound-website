import React from 'react';

const STATUS_CLASS = {
  Reported: 'badge-reported',
  Found: 'badge-found',
  Claimed: 'badge-claimed',
  Returned: 'badge-returned',
};

export default function StatusBadge({ status }) {
  return <span className={`badge ${STATUS_CLASS[status] || 'badge-found'}`}>{status}</span>;
}
