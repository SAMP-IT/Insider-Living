import { useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  MessageSquare, Users, Clock, Star, MapPin,
  Edit3, Bookmark, Share2, Flame, Heart, ThumbsDown
} from 'lucide-react'
import PostCard from '../components/PostCard'
import Sidebar from '../components/Sidebar'
import ComposeModal from '../components/ComposeModal'
import { buildings, posts } from '../data/mockData'

export default function BuildingPage({ user, onAuthClick }) {
  const { id } = useParams()
  const building = buildings.find((b) => b.id === id)
  const buildingPosts = posts.filter((p) => p.buildingId === id)
  const [activeTab, setActiveTab] = useState('discussions')
  const [sortBy, setSortBy] = useState('hot')
  const [showCompose, setShowCompose] = useState(false)
  const [saved, setSaved] = useState(false)

  // Building reaction state
  const [fires, setFires] = useState(building?.fires || 0)
  const [loves, setLoves] = useState(building?.loves || 0)
  const [downvotes, setDownvotes] = useState(0)
  const [fireActive, setFireActive] = useState(false)
  const [loveActive, setLoveActive] = useState(false)
  const [downActive, setDownActive] = useState(false)

  if (!building) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <h3>Building not found</h3>
            <p>We couldn&apos;t find that building. Try searching for it.</p>
          </div>
        </div>
      </div>
    )
  }

  const sortedPosts = [...buildingPosts].sort((a, b) => {
    if (sortBy === 'hot') return b.votes - a.votes
    if (sortBy === 'new') return 0
    if (sortBy === 'top') return b.votes - a.votes
    if (sortBy === 'controversial') return (b.fires || 0) - (a.fires || 0)
    return 0
  })

  const handleCompose = () => {
    if (!user) {
      onAuthClick('signup')
    } else {
      setShowCompose(true)
    }
  }

  return (
    <div className="page">
      <div className="container">
        {/* Building Hero */}
        <div className="building-hero">
          <div className="building-hero-top">
            <div className="building-avatar">{building.emoji}</div>
            <div className="building-info" style={{ flex: 1 }}>
              <h1>{building.name}</h1>
              <div className="building-address" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={14} />
                {building.address}
              </div>
              <div className="building-quick-stats">
                <div className="building-quick-stat">
                  <MessageSquare size={16} />
                  {building.posts} discussions
                </div>
                <div className="building-quick-stat">
                  <Users size={16} />
                  {building.members} members
                </div>
                <div className="building-quick-stat">
                  <Clock size={16} />
                  Active {building.lastActive}
                </div>
                <div className="building-quick-stat">
                  <Star size={16} />
                  {building.rating} / 5
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                className={`btn ${saved ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => setSaved(!saved)}
              >
                <Bookmark size={16} />
                {saved ? 'Saved' : 'Save'}
              </button>
              <button className="btn btn-secondary">
                <Share2 size={16} />
                Share
              </button>
            </div>
          </div>

          {/* Building Reactions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
            <div className="building-card-tags" style={{ flex: 1 }}>
              {building.tags.map((tag) => (
                <span key={tag} className={`tag ${tag === 'hot' ? 'tag-hot' : tag === 'trending' ? 'tag-trending' : tag === 'new' ? 'tag-new' : ''}`}>
                  {tag}
                </span>
              ))}
              <span className="tag">{building.neighborhood}</span>
            </div>
            <div className="reaction-bar" style={{ borderTop: 'none', marginTop: 0, paddingTop: 0 }}>
              <button
                className={`reaction-btn ${fireActive ? 'reaction-active reaction-fire' : ''}`}
                onClick={() => { setFireActive(!fireActive); setFires(fireActive ? fires - 1 : fires + 1) }}
              >
                <Flame size={14} />
                <span>{fires}</span>
              </button>
              <button
                className={`reaction-btn ${loveActive ? 'reaction-active reaction-love' : ''}`}
                onClick={() => { setLoveActive(!loveActive); setLoves(loveActive ? loves - 1 : loves + 1) }}
              >
                <Heart size={14} />
                <span>{loves}</span>
              </button>
              <button
                className={`reaction-btn ${downActive ? 'reaction-active reaction-down' : ''}`}
                onClick={() => { setDownActive(!downActive); setDownvotes(downActive ? downvotes - 1 : downvotes + 1) }}
              >
                <ThumbsDown size={14} />
                <span>{downvotes || ''}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="building-tabs">
          <button
            className={`building-tab ${activeTab === 'discussions' ? 'active' : ''}`}
            onClick={() => setActiveTab('discussions')}
          >
            Discussions
          </button>
          <button
            className={`building-tab ${activeTab === 'concerns' ? 'active' : ''}`}
            onClick={() => setActiveTab('concerns')}
          >
            Real Concerns
          </button>
          <button
            className={`building-tab ${activeTab === 'info' ? 'active' : ''}`}
            onClick={() => setActiveTab('info')}
          >
            Building Info
          </button>
        </div>

        <div className="sidebar-layout">
          <div>
            {/* Write Post */}
            <div className="write-post" onClick={handleCompose}>
              <div className="write-post-avatar">
                <Edit3 size={16} color="var(--gray-500)" />
              </div>
              <div className="write-post-input">
                Share your experience or start a discussion...
              </div>
              <button className="btn btn-primary" onClick={(e) => { e.stopPropagation(); handleCompose() }}>
                Post
              </button>
            </div>

            {/* Sort Bar */}
            <div className="sort-bar">
              <div className="sort-options">
                {['hot', 'new', 'top', 'controversial'].map((s) => (
                  <button
                    key={s}
                    className={`sort-option ${sortBy === s ? 'active' : ''}`}
                    onClick={() => setSortBy(s)}
                  >
                    {s.charAt(0).toUpperCase() + s.slice(1)}
                  </button>
                ))}
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>
                {buildingPosts.length} discussions
              </span>
            </div>

            {/* Posts */}
            <div className="post-list">
              {sortedPosts.length > 0 ? (
                sortedPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))
              ) : (
                <div className="card">
                  <div className="empty-state">
                    <h3>No discussions yet</h3>
                    <p>Be the first to start a conversation about this building.</p>
                    <button className="btn btn-primary" style={{ marginTop: '16px' }} onClick={handleCompose}>
                      Start Discussion
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <Sidebar user={user} onAuthClick={onAuthClick} />
        </div>
      </div>

      {showCompose && (
        <ComposeModal
          buildingName={building.name}
          onClose={() => setShowCompose(false)}
          onSubmit={(data) => {
            setShowCompose(false)
          }}
        />
      )}
    </div>
  )
}
