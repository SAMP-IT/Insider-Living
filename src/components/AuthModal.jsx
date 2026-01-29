import { useState } from 'react'
import { X, Eye, EyeOff, Shield } from 'lucide-react'

export default function AuthModal({ mode, onClose, onAuth, onToggleMode }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [email, setEmail] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const isLogin = mode === 'login'

  const handleSubmit = (e) => {
    e.preventDefault()
    onAuth({ username, password, email: email || null })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <X size={18} />
        </button>

        <h2>{isLogin ? 'Welcome back' : 'Join the conversation'}</h2>
        <p>
          {isLogin
            ? 'Log in to post, vote, and save buildings.'
            : 'Create an anonymous account. No real name required.'}
        </p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              type="text"
              className="form-input"
              placeholder="Choose an anonymous username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="Choose a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{ paddingRight: '40px' }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--gray-400)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {!isLogin && (
            <div className="form-group">
              <label className="form-label">
                Email <span style={{ fontWeight: 400, color: 'var(--text-tertiary)' }}>(optional)</span>
              </label>
              <input
                type="email"
                className="form-input"
                placeholder="Only for password recovery"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className="form-hint">
                We never share your email. It&apos;s only used if you need to reset your password.
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 'var(--space-4)' }}>
            {isLogin ? 'Log In' : 'Create Anonymous Account'}
          </button>
        </form>

        {!isLogin && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            marginTop: 'var(--space-4)',
            padding: 'var(--space-3)',
            background: 'var(--gray-50)',
            borderRadius: 'var(--radius-md)',
            fontSize: '0.8rem',
            color: 'var(--text-tertiary)',
          }}>
            <Shield size={16} style={{ flexShrink: 0 }} />
            Your identity is fully anonymous. No personal information is tied to your account.
          </div>
        )}

        <div className="form-toggle">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={onToggleMode}>
            {isLogin ? 'Sign Up' : 'Log In'}
          </button>
        </div>
      </div>
    </div>
  )
}
