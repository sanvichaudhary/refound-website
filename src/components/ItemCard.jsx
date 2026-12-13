import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Tag, ArrowRight } from 'lucide-react';
import StatusBadge from './StatusBadge';

export default function ItemCard({ item }) {
  return (
    <article className="card item-card">
      <div className="item-thumb">
        <img src={item.image} alt={item.name} />
        <div className="item-thumb-badges">
          <StatusBadge status={item.status} />
          {item.isDemo && <span className="badge badge-demo">Demo Data</span>}
        </div>
      </div>

      <div className="item-body">
        <h3 style={{ fontSize: '1.08rem' }}>{item.name}</h3>

        <div className="item-meta">
          <div className="meta-row">
            <Tag size={14} color="#2563EB" />
            <span>{item.category}</span>
          </div>
          <div className="meta-row">
            <MapPin size={14} color="#14B8A6" />
            <span>{item.location}</span>
          </div>
          <div className="meta-row">
            <Calendar size={14} color="#64748B" />
            <span>Found: {item.date}</span>
          </div>
        </div>

        <div className="item-footer">
          <Link to={`/item/${item.id}`} className="btn btn-outline btn-sm" style={{ width: '100%' }}>
            View Details <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
