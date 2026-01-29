import { useState } from 'react'
import { ChevronUp, ChevronDown, Flame, Heart, MessageSquare, Flag } from 'lucide-react'

export default function CommentCard({ comment }) {
  const [votes, setVotes] = useState(comment.votes)
  const [voteState, setVoteState] = useState(0)
  const [fires, setFires] = useState(comment.fires || 0)
  const [loves, setLoves] = useState(comment.loves || 0)
  const [fireActive, setFireActive] = useState(false)
  const [loveActive, setLoveActive] = useState(false)

  const handleUpvote = () => {
    if (voteState === 1) {
      setVotes(comment.votes)
      setVoteState(0)
    } else {
      setVotes(comment.votes + 1 - (voteState === -1 ? -1 : 0))
      setVoteState(1)
    }
  }

  const handleDownvote = () => {
    if (voteState === -1) {
      setVotes(comment.votes)
      setVoteState(0)
    } else {
      setVotes(comment.votes - 1 + (voteState === 1 ? 1 : 0))
      setVoteState(-1)
    }
  }

  return (
    <div className="comment-card">
      <div className="comment-vote-col">
        <button
          className={`vote-btn vote-btn-sm ${voteState === 1 ? 'upvoted' : ''}`}
          onClick={handleUpvote}
        >
          <ChevronUp size={14} />
        </button>
        <span className={`vote-count vote-count-sm ${votes < 0 ? 'vote-negative' : ''}`}>{votes}</span>
        <button
          className={`vote-btn vote-btn-sm ${voteState === -1 ? 'downvoted' : ''}`}
          onClick={handleDownvote}
        >
          <ChevronDown size={14} />
        </button>
      </div>
      <div className="comment-body-col">
        <div className="comment-meta">
          <span className="comment-author">{comment.author}</span>
          <span className="post-dot" />
          <span>{comment.timeAgo}</span>
        </div>
        <div className="comment-text">{comment.body}</div>
        <div className="comment-actions">
          <button
            className={`reaction-btn reaction-btn-sm ${fireActive ? 'reaction-active reaction-fire' : ''}`}
            onClick={() => { setFireActive(!fireActive); setFires(fireActive ? fires - 1 : fires + 1) }}
          >
            <Flame size={12} />
            <span>{fires || ''}</span>
          </button>
          <button
            className={`reaction-btn reaction-btn-sm ${loveActive ? 'reaction-active reaction-love' : ''}`}
            onClick={() => { setLoveActive(!loveActive); setLoves(loveActive ? loves - 1 : loves + 1) }}
          >
            <Heart size={12} />
            <span>{loves || ''}</span>
          </button>
          <button className="post-action post-action-sm">
            <MessageSquare size={12} />
            Reply
          </button>
          <button className="post-action post-action-sm">
            <Flag size={12} />
          </button>
        </div>
      </div>
    </div>
  )
}
