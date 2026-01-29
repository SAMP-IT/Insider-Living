import { useSearchParams } from 'react-router-dom'
import { Search, Building2, MessageSquare } from 'lucide-react'
import BuildingCard from '../components/BuildingCard'
import PostCard from '../components/PostCard'
import { buildings, posts } from '../data/mockData'

export default function SearchPage() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get('q') || ''
  const q = query.toLowerCase()

  const matchedBuildings = buildings.filter(
    (b) =>
      b.name.toLowerCase().includes(q) ||
      b.address.toLowerCase().includes(q) ||
      b.neighborhood.toLowerCase().includes(q) ||
      b.tags.some((t) => t.toLowerCase().includes(q))
  )

  const matchedPosts = posts.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.body.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q))
  )

  const buildingMap = Object.fromEntries(buildings.map((b) => [b.id, b]))

  return (
    <div className="page">
      <div className="container">
        <div style={{ marginBottom: 'var(--space-8)' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.8rem',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            marginBottom: 'var(--space-2)',
          }}>
            Results for &ldquo;{query}&rdquo;
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {matchedBuildings.length} buildings &middot; {matchedPosts.length} discussions
          </p>
        </div>

        {matchedBuildings.length > 0 && (
          <section style={{ marginBottom: 'var(--space-10)' }}>
            <div className="section-header">
              <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Building2 size={18} />
                Buildings
              </h2>
            </div>
            <div className="grid-3">
              {matchedBuildings.map((building) => (
                <BuildingCard key={building.id} building={building} />
              ))}
            </div>
          </section>
        )}

        {matchedPosts.length > 0 && (
          <section>
            <div className="section-header">
              <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MessageSquare size={18} />
                Discussions
              </h2>
            </div>
            <div className="post-list">
              {matchedPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  showBuilding
                  buildingName={buildingMap[post.buildingId]?.name}
                />
              ))}
            </div>
          </section>
        )}

        {matchedBuildings.length === 0 && matchedPosts.length === 0 && (
          <div className="card">
            <div className="empty-state">
              <div className="empty-state-icon">
                <Search size={28} />
              </div>
              <h3>No results found</h3>
              <p>Try searching for a different building name, address, or neighborhood.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
