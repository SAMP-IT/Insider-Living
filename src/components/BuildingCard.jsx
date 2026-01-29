import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { MessageSquare, Users, Clock, Flame, Heart, ThumbsDown } from 'lucide-react'

export default function BuildingCard({ building }) {
  const navigate = useNavigate()
  const [fires, setFires] = useState(building.fires || 0)
  const [loves, setLoves] = useState(building.loves || 0)
  const [downvotes, setDownvotes] = useState(0)
  const [fireActive, setFireActive] = useState(false)
  const [loveActive, setLoveActive] = useState(false)
  const [downActive, setDownActive] = useState(false)

  const tagClass = (tag) => {
    if (tag === 'hot') return 'tag tag-hot'
    if (tag === 'trending') return 'tag tag-trending'
    if (tag === 'new') return 'tag tag-new'
    return 'tag'
  }

  const handleFire = (e) => {
    e.stopPropagation()
    setFireActive(!fireActive)
    setFires(fireActive ? fires - 1 : fires + 1)
  }

  const handleLove = (e) => {
    e.stopPropagation()
    setLoveActive(!loveActive)
    setLoves(loveActive ? loves - 1 : loves + 1)
  }

  const handleDown = (e) => {
    e.stopPropagation()
    setDownActive(!downActive)
    setDownvotes(downActive ? downvotes - 1 : downvotes + 1)
  }

  return (
    <div
      className="card card-clickable building-card"
      onClick={() => navigate(`/building/${building.id}`)}
    >
      <div className="building-card-header">
        <div className="building-card-avatar">{building.emoji}</div>
        <div className="building-card-info">
          <div className="building-card-name">{building.name}</div>
          <div className="building-card-address">{building.address}</div>
        </div>
      </div>
      <div className="building-card-stats">
        <div className="building-card-stat">
          <MessageSquare size={14} />
          {building.posts} posts
        </div>
        <div className="building-card-stat">
          <Users size={14} />
          {building.members} members
        </div>
        <div className="building-card-stat">
          <Clock size={14} />
          {building.lastActive}
        </div>
      </div>
      <div className="building-card-tags">
        {building.tags.map((tag) => (
          <span key={tag} className={tagClass(tag)}>{tag}</span>
        ))}
      </div>
      <div className="reaction-bar">
        <button
          className={`reaction-btn ${fireActive ? 'reaction-active reaction-fire' : ''}`}
          onClick={handleFire}
        >
          <Flame size={14} />
          <span>{fires}</span>
        </button>
        <button
          className={`reaction-btn ${loveActive ? 'reaction-active reaction-love' : ''}`}
          onClick={handleLove}
        >
          <Heart size={14} />
          <span>{loves}</span>
        </button>
        <button
          className={`reaction-btn ${downActive ? 'reaction-active reaction-down' : ''}`}
          onClick={handleDown}
        >
          <ThumbsDown size={14} />
          <span>{downvotes || ''}</span>
        </button>
      </div>
    </div>
  )
}
