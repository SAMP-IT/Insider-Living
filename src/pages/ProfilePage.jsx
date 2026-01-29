import { useState } from 'react'
import { MessageSquare, ChevronUp, Bookmark, Calendar, Settings, LogOut } from 'lucide-react'
import BuildingCard from '../components/BuildingCard'
import PostCard from '../components/PostCard'
import { buildings, posts } from '../data/mockData'

export default function ProfilePage({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('posts')

  // Mock user data
  const userPosts = posts.slice(0, 3)
  const savedBuildings = buildings.slice(0, 4)

  if (!user) {
    return (
      <div className="page">
        <div className="container">
          <div className="card">
            <div className="empty-state">
              <h3>Not logged in</h3>
              <p>Create an anonymous account to access your profile.</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="page">
      <div className="container">
        {/* Profile Header */}
        <div className="profile-header">
          <div className="profile-avatar">
            {user.username.charAt(0).toUpperCase()}
          </div>
          <div className="profile-info" style={{ flex: 1 }}>
            <h1>{user.username}</h1>
            <div className="profile-joined">
              <Calendar size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '4px' }} />
              Joined January 2025
            </div>
            <div className="profile-stats-row">
              <div className="profile-stat">
                <strong>23</strong> posts
              </div>
              <div className="profile-stat">
                <strong>142</strong> upvotes received
              </div>
              <div className="profile-stat">
                <strong>4</strong> buildings saved
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-secondary btn-icon" data-tooltip="Settings">
              <Settings size={18} />
            </button>
            <button className="btn btn-secondary" onClick={onLogout}>
              <LogOut size={16} />
              Log Out
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="building-tabs" style={{ marginBottom: 'var(--space-6)' }}>
          <button
            className={`building-tab ${activeTab === 'posts' ? 'active' : ''}`}
            onClick={() => setActiveTab('posts')}
          >
            <MessageSquare size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} />
            My Posts
          </button>
          <button
            className={`building-tab ${activeTab === 'upvoted' ? 'active' : ''}`}
            onClick={() => setActiveTab('upvoted')}
          >
            <ChevronUp size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} />
            Upvoted
          </button>
          <button
            className={`building-tab ${activeTab === 'saved' ? 'active' : ''}`}
            onClick={() => setActiveTab('saved')}
          >
            <Bookmark size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }} />
            Saved Buildings
          </button>
        </div>

        {/* Content */}
        {activeTab === 'posts' && (
          <div className="post-list">
            {userPosts.map((post) => (
              <PostCard key={post.id} post={post} showBuilding buildingName={
                buildings.find((b) => b.id === post.buildingId)?.name
              } />
            ))}
          </div>
        )}

        {activeTab === 'upvoted' && (
          <div className="post-list">
            {posts.slice(2, 5).map((post) => (
              <PostCard key={post.id} post={post} showBuilding buildingName={
                buildings.find((b) => b.id === post.buildingId)?.name
              } />
            ))}
          </div>
        )}

        {activeTab === 'saved' && (
          <div className="saved-buildings-grid">
            {savedBuildings.map((building) => (
              <BuildingCard key={building.id} building={building} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
