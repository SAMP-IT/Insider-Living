import { useNavigate } from 'react-router-dom'
import { Flame } from 'lucide-react'
import { buildings } from '../data/mockData'

export default function Sidebar({ onAuthClick, user }) {
  const navigate = useNavigate()

  const trendingBuildings = [...buildings]
    .sort((a, b) => b.posts - a.posts)
    .slice(0, 7)

  return (
    <aside>
      {!user && (
        <div className="sidebar-widget sidebar-cta">
          <h3>Join the Conversation</h3>
          <p>Create an anonymous account to post, vote, react, and save buildings.</p>
          <button className="btn btn-primary" onClick={() => onAuthClick('signup')}>
            Create Account
          </button>
        </div>
      )}

      <div className="sidebar-widget">
        <div className="sidebar-widget-title" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Flame size={16} color="var(--brand-orange)" />
          Trending Buildings
        </div>
        {trendingBuildings.map((b, i) => (
          <div
            key={b.id}
            className="sidebar-building-item"
            onClick={() => navigate(`/building/${b.id}`)}
          >
            <span className="sidebar-building-rank">{i + 1}</span>
            <div style={{ fontSize: '1.2rem', flexShrink: 0 }}>{b.emoji}</div>
            <div className="sidebar-building-info">
              <div className="sidebar-building-name">{b.name}</div>
              <div className="sidebar-building-detail">{b.posts} discussions &middot; {b.neighborhood}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="sidebar-widget">
        <div className="sidebar-widget-title">About Insider Living</div>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-tertiary)', lineHeight: 1.6 }}>
          Insider Living is a fully anonymous forum where NYC residents share
          real concerns and honest discussions about their buildings. No names, no judgment
          &mdash; just the truth about where you live.
        </p>
        <div style={{
          marginTop: '16px',
          padding: '12px',
          background: 'var(--gray-50)',
          borderRadius: 'var(--radius-md)',
          fontSize: '0.75rem',
          color: 'var(--text-tertiary)',
          lineHeight: 1.5,
        }}>
          All content reflects individual user experiences. Insider Living
          assumes no liability for user-generated content.
        </div>
      </div>
    </aside>
  )
}
