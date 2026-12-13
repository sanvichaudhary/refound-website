import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Info, RotateCcw, FilePlus2 } from 'lucide-react';
import { useReFound } from '../context/ReFoundContext';
import { CATEGORIES, LOCATIONS } from '../data/demoData';
import ItemCard from '../components/ItemCard';

export default function BrowseItemsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { foundItems } = useReFound();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [location, setLocation] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');

  useEffect(() => {
    const qParam = searchParams.get('q');
    const cParam = searchParams.get('category');
    if (qParam !== null) setQuery(qParam);
    if (cParam !== null) setCategory(cParam);
  }, [searchParams]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return foundItems
      .filter((item) => {
        const matchesQuery =
          !q ||
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.location.toLowerCase().includes(q);
        const matchesCat = category === 'All' || item.category === category;
        const matchesLoc = location === 'All' || item.location === location;
        return matchesQuery && matchesCat && matchesLoc;
      })
      .sort((a, b) => {
        const diff = new Date(b.date) - new Date(a.date);
        return sortOrder === 'newest' ? diff : -diff;
      });
  }, [foundItems, query, category, location, sortOrder]);

  function clearFilters() {
    setQuery('');
    setCategory('All');
    setLocation('All');
    setSortOrder('newest');
    setSearchParams({});
  }

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <h1>Browse Found Items</h1>
          <p>
            Search and filter centralized campus listings uploaded by finders. Click any item to
            inspect details or request contact.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 28 }}>
        <div className="container">
          <div className="notice-box notice-blue" style={{ marginBottom: 18 }}>
            <Info size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>
              <strong>Demonstration Data:</strong> Preloaded listings marked <em>Demo Data</em> are
              sample records for prototype walkthroughs. New items you upload via{' '}
              <Link to="/upload-found" style={{ textDecoration: 'underline', fontWeight: 700 }}>
                Upload Found Item
              </Link>{' '}
              also appear here immediately.
            </span>
          </div>

          <div className="card filters-bar">
            <div style={{ position: 'relative' }}>
              <input
                className="input"
                type="text"
                placeholder="Search by item name or description..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search found items"
              />
            </div>

            <select
              className="select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <select
              className="select"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              aria-label="Filter by campus location"
            >
              <option value="All">All Locations</option>
              {LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc}
                </option>
              ))}
            </select>

            <select
              className="select"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              aria-label="Sort items"
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 16,
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <span style={{ fontSize: '0.9rem', color: 'var(--muted)', fontWeight: 600 }}>
              Showing {filteredItems.length} of {foundItems.length} listings
            </span>
            {(query || category !== 'All' || location !== 'All') && (
              <button type="button" className="btn btn-outline btn-sm" onClick={clearFilters}>
                <RotateCcw size={14} /> Clear Filters
              </button>
            )}
          </div>

          {filteredItems.length > 0 ? (
            <div className="items-grid">
              {filteredItems.map((item) => (
                <ItemCard key={item.id} item={item} />
              ))}
            </div>
          ) : (
            <div className="card empty-state">
              <Search size={36} color="#94A3B8" />
              <h3>No matching found items</h3>
              <p style={{ color: 'var(--muted)', maxWidth: 440, fontSize: '0.92rem' }}>
                We could not find a listing matching your current filters. You can clear your search
                or submit a Lost Item Report so finders can match it later.
              </p>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 6 }}>
                <button type="button" className="btn btn-outline btn-sm" onClick={clearFilters}>
                  Reset Filters
                </button>
                <Link to="/report-lost" className="btn btn-primary btn-sm">
                  <FilePlus2 size={15} /> Report Lost Item
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
