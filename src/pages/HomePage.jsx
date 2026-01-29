import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, ArrowRight, TrendingUp, Flame, Star, Zap } from 'lucide-react'
import BuildingCard from '../components/BuildingCard'
import PostCard from '../components/PostCard'
import Sidebar from '../components/Sidebar'
import { buildings, posts, neighborhoods } from '../data/mockData'

export default function HomePage({ user, onAuthClick }) {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const trendingPosts = [...posts].sort((a, b) => b.votes - a.votes).slice(0, 6)
  const hotBuildings = [...buildings].sort((a, b) => b.fires - a.fires).slice(0, 6)
  const buildingMap = Object.fromEntries(buildings.map((b) => [b.id, b]))

  return (
    <div className="page">
      <div className="container">
        {/* Hero */}
        <section id="hero" className="hero">
          <div className="hero-badge">
            <Zap size={14} />
            100% Anonymous NYC Building Forum
          </div>
          <h1>
            The real talk about NYC<br />
            buildings that <span className="accent">StreetEasy won&apos;t tell you</span>
          </h1>
          <p>
            Anonymous discussions from actual residents. Management issues, hidden fees,
            who really lives there, and the real concerns in between.
          </p>

          <form className="hero-search" onSubmit={handleSearch}>
            <Search size={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search by building name, address, or neighborhood..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          <div className="neighborhoods">
            {neighborhoods.slice(0, 12).map((n) => (
              <button
                key={n}
                className="neighborhood-tag"
                onClick={() => navigate(`/search?q=${encodeURIComponent(n)}`)}
              >
                {n}
              </button>
            ))}
          </div>

          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-value">12,400+</div>
              <div className="hero-stat-label">Buildings Listed</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">48,200+</div>
              <div className="hero-stat-label">Forum Discussions</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-value">156K+</div>
              <div className="hero-stat-label">Active Members</div>
            </div>
          </div>
        </section>

        {/* Hot Buildings */}
        <section id="explore" style={{ marginBottom: 'var(--space-12)' }}>
          <div className="section-header">
            <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Flame size={20} color="var(--brand-orange)" />
              Most Active Buildings
            </h2>
            <button className="section-link" onClick={() => navigate('/explore')}>
              View all <ArrowRight size={14} />
            </button>
          </div>
          <div className="grid-3">
            {hotBuildings.map((building) => (
              <BuildingCard key={building.id} building={building} />
            ))}
          </div>
        </section>

        {/* Trending Posts + Sidebar */}
        <div id="trending" className="sidebar-layout">
          <section>
            <div className="section-header">
              <h2 className="section-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrendingUp size={20} color="var(--brand-orange)" />
                Trending Discussions
              </h2>
            </div>
            <div className="post-list">
              {trendingPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  showBuilding
                  buildingName={buildingMap[post.buildingId]?.name}
                />
              ))}
            </div>
          </section>

          <Sidebar user={user} onAuthClick={onAuthClick} />
        </div>
      </div>
    </div>
  )
}
