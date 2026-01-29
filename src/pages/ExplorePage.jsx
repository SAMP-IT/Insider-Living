import { useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import BuildingCard from '../components/BuildingCard'
import { buildings, neighborhoods } from '../data/mockData'

export default function ExplorePage() {
  const [selectedNeighborhood, setSelectedNeighborhood] = useState('All')
  const [sortBy, setSortBy] = useState('active')
  const [searchQuery, setSearchQuery] = useState('')

  const allNeighborhoods = ['All', ...new Set(buildings.map((b) => b.neighborhood))]

  let filtered = buildings
  if (selectedNeighborhood !== 'All') {
    filtered = filtered.filter((b) => b.neighborhood === selectedNeighborhood)
  }
  if (searchQuery) {
    const q = searchQuery.toLowerCase()
    filtered = filtered.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q) ||
        b.neighborhood.toLowerCase().includes(q)
    )
  }

  filtered = [...filtered].sort((a, b) => {
    if (sortBy === 'active') return b.posts - a.posts
    if (sortBy === 'members') return b.members - a.members
    if (sortBy === 'rating') return b.rating - a.rating
    if (sortBy === 'hottest') return (b.fires || 0) - (a.fires || 0)
    if (sortBy === 'loved') return (b.loves || 0) - (a.loves || 0)
    return 0
  })

  return (
    <div className="page">
      <div className="container">
        <div style={{ marginBottom: 'var(--space-8)' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            marginBottom: 'var(--space-2)',
          }}>
            Explore Buildings
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
            Browse NYC apartment buildings and discover real discussions and concerns from residents.
          </p>
        </div>

        {/* Filters */}
        <div style={{
          display: 'flex',
          gap: 'var(--space-4)',
          marginBottom: 'var(--space-6)',
          alignItems: 'center',
          flexWrap: 'wrap',
        }}>
          <div className="search-bar" style={{ maxWidth: '320px' }}>
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Filter buildings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            {allNeighborhoods.map((n) => (
              <button
                key={n}
                className={`neighborhood-tag ${selectedNeighborhood === n ? '' : ''}`}
                style={selectedNeighborhood === n ? {
                  borderColor: 'var(--brand-orange)',
                  color: 'var(--brand-orange)',
                  background: 'rgba(255, 107, 53, 0.04)',
                } : {}}
                onClick={() => setSelectedNeighborhood(n)}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* Sort */}
        <div className="sort-bar" style={{ marginBottom: 'var(--space-5)' }}>
          <div className="sort-options">
            <SlidersHorizontal size={14} style={{ color: 'var(--text-tertiary)', marginRight: '8px' }} />
            {[
              { key: 'active', label: 'Most Active' },
              { key: 'hottest', label: 'Most Fire' },
              { key: 'loved', label: 'Most Loved' },
              { key: 'members', label: 'Most Members' },
              { key: 'rating', label: 'Highest Rated' },
            ].map((s) => (
              <button
                key={s.key}
                className={`sort-option ${sortBy === s.key ? 'active' : ''}`}
                onClick={() => setSortBy(s.key)}
              >
                {s.label}
              </button>
            ))}
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
            {filtered.length} buildings
          </span>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid-3">
            {filtered.map((building) => (
              <BuildingCard key={building.id} building={building} />
            ))}
          </div>
        ) : (
          <div className="card">
            <div className="empty-state">
              <h3>No buildings found</h3>
              <p>Try a different search or filter to find what you&apos;re looking for.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
