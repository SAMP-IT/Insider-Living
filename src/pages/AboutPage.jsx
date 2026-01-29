import { Shield, Eye, Users, MessageSquare, ChevronUp, Heart, Flame, AlertTriangle } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '720px' }}>
        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 2.8rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1.15,
            marginBottom: 'var(--space-5)',
          }}>
            The NYC building forum<br />
            that <span style={{
              background: 'linear-gradient(135deg, var(--brand-orange), var(--brand-coral))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>keeps it real</span>
          </h1>
          <p style={{
            fontSize: '1.1rem',
            color: 'var(--text-secondary)',
            lineHeight: 1.7,
            maxWidth: '540px',
            margin: '0 auto',
          }}>
            Insider Living is a fully anonymous, Reddit-style forum dedicated to NYC
            apartment buildings. Each building is its own discussion board where real
            residents share real concerns and experiences.
          </p>
        </div>

        {/* Features */}
        <div style={{ display: 'grid', gap: 'var(--space-6)', marginBottom: 'var(--space-12)' }}>
          {[
            {
              icon: <Eye size={22} />,
              title: 'What StreetEasy won\'t tell you',
              body: 'Get the details that matter — who lives there, day-to-day issues, management realities, unexpected fees, and the honest truth about noise, pests, and building quality.',
            },
            {
              icon: <Shield size={22} />,
              title: 'Fully anonymous',
              body: 'No personal names tied to accounts. Your identity stays private. Email is optional and only used for password recovery if you choose to provide one.',
            },
            {
              icon: <Users size={22} />,
              title: 'Community-driven forums',
              body: 'Browse freely without an account. Create an anonymous account to post, comment, and vote. Your voice matters — upvotes and downvotes shape what the community sees.',
            },
            {
              icon: <MessageSquare size={22} />,
              title: 'Building-specific discussion boards',
              body: 'Every NYC building has its own forum. Find your building and see what residents past and present are discussing — real concerns, real experiences.',
            },
            {
              icon: <Flame size={22} />,
              title: 'React with fire, love, or downvote',
              body: 'Beyond upvotes and downvotes, react to posts, comments, and buildings with fire and love. Express what\'s hot, what you appreciate, or flag what deserves a downvote.',
            },
            {
              icon: <Heart size={22} />,
              title: 'Save & track buildings',
              body: 'Save buildings to your profile to track discussions over time. Perfect for apartment hunters researching their next move.',
            },
          ].map((feature, i) => (
            <div key={i} className="card" style={{ padding: 'var(--space-6)', display: 'flex', gap: 'var(--space-5)' }}>
              <div style={{
                width: '48px',
                height: '48px',
                borderRadius: 'var(--radius-md)',
                background: 'rgba(255, 107, 53, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--brand-orange)',
                flexShrink: 0,
              }}>
                {feature.icon}
              </div>
              <div>
                <h3 style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.05rem',
                  fontWeight: 700,
                  marginBottom: 'var(--space-2)',
                  letterSpacing: '-0.01em',
                }}>
                  {feature.title}
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                  {feature.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="card" style={{
          padding: 'var(--space-6)',
          background: 'var(--gray-50)',
          borderColor: 'var(--border-default)',
        }}>
          <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
            <AlertTriangle size={20} style={{ color: 'var(--warning)', flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h3 style={{
                fontFamily: 'var(--font-display)',
                fontSize: '0.95rem',
                fontWeight: 700,
                marginBottom: 'var(--space-2)',
              }}>
                Content Disclaimer
              </h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', lineHeight: 1.65 }}>
                All content on Insider Living is user-generated and reflects individual experiences
                shared within an open forum. Insider Living assumes no liability for the accuracy,
                completeness, or reliability of any user-generated content. Posts and comments
                represent the views of their authors and do not constitute endorsement by the platform.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
