import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ChevronUp, ChevronDown, MessageSquare, Share2, Bookmark,
  Flame, Heart
} from 'lucide-react'
import CommentCard from './CommentCard'
import { comments as allComments } from '../data/mockData'

export default function PostCard({ post, showBuilding = false, buildingName, expandable = true }) {
  const [votes, setVotes] = useState(post.votes)
  const [voteState, setVoteState] = useState(0) // -1, 0, 1
  const [fires, setFires] = useState(post.fires || 0)
  const [loves, setLoves] = useState(post.loves || 0)
  const [fireActive, setFireActive] = useState(false)
  const [loveActive, setLoveActive] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const navigate = useNavigate()

  const postComments = allComments.filter((c) => c.postId === post.id)

  const handleUpvote = (e) => {
    e.stopPropagation()
    if (voteState === 1) {
      setVotes(post.votes)
      setVoteState(0)
    } else {
      setVotes(post.votes + 1 - (voteState === -1 ? -1 : 0))
      setVoteState(1)
    }
  }

  const handleDownvote = (e) => {
    e.stopPropagation()
    if (voteState === -1) {
      setVotes(post.votes)
      setVoteState(0)
    } else {
      setVotes(post.votes - 1 + (voteState === 1 ? 1 : 0))
      setVoteState(-1)
    }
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

  const toggleExpand = () => {
    if (expandable && postComments.length > 0) {
      setExpanded(!expanded)
    }
  }

  return (
    <div className={`card post-card-wrapper ${expanded ? 'post-expanded' : ''}`}>
      <div className="post-card">
        <div className="vote-column">
          <button
            className={`vote-btn ${voteState === 1 ? 'upvoted' : ''}`}
            onClick={handleUpvote}
          >
            <ChevronUp size={18} />
          </button>
          <span className="vote-count">{votes}</span>
          <button
            className={`vote-btn ${voteState === -1 ? 'downvoted' : ''}`}
            onClick={handleDownvote}
          >
            <ChevronDown size={18} />
          </button>
        </div>
        <div className="post-content">
          <div className="post-meta">
            <span className="post-author">{post.author}</span>
            <span className="post-dot" />
            <span>{post.timeAgo}</span>
            {showBuilding && buildingName && (
              <>
                <span className="post-dot" />
                <span>in <strong
                  style={{ cursor: 'pointer', color: 'var(--brand-orange)' }}
                  onClick={(e) => { e.stopPropagation(); navigate(`/building/${post.buildingId}`) }}
                >{buildingName}</strong></span>
              </>
            )}
          </div>
          <div
            className="post-title"
            style={{ cursor: 'pointer' }}
            onClick={() => navigate(`/building/${post.buildingId}`)}
          >
            {post.title}
          </div>
          <div className="post-body">
            {expanded ? post.body : (post.body.length > 200 ? post.body.slice(0, 200) + '...' : post.body)}
          </div>

          {/* Reactions Row */}
          <div className="post-reactions">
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
          </div>

          {/* Actions Row */}
          <div className="post-actions">
            <button className="post-action" onClick={(e) => { e.stopPropagation(); toggleExpand(); }}>
              <MessageSquare size={16} />
              {post.commentCount} comments
              {expandable && postComments.length > 0 && (
                <span className="expand-indicator">{expanded ? '▲' : '▼'}</span>
              )}
            </button>
            <button className="post-action" onClick={(e) => e.stopPropagation()}>
              <Share2 size={16} />
              Share
            </button>
            <button
              className={`post-action ${bookmarked ? 'post-action-active' : ''}`}
              onClick={(e) => { e.stopPropagation(); setBookmarked(!bookmarked); }}
            >
              <Bookmark size={16} fill={bookmarked ? 'currentColor' : 'none'} />
              {bookmarked ? 'Saved' : 'Save'}
            </button>
          </div>
        </div>
      </div>

      {/* Expanded Comments Section */}
      {expanded && postComments.length > 0 && (
        <div className="post-comments-section">
          <div className="post-comments-header">
            <span>{postComments.length} comments</span>
          </div>
          <div className="post-comments-list">
            {postComments.map((comment) => (
              <CommentCard key={comment.id} comment={comment} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
