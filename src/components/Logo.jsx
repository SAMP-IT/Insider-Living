import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" className="logo">
      <div className="logo-icon">
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21V9l9-6 9 6v12" />
          <circle cx="12" cy="13" r="2.5" fill="white" stroke="none" />
          <path d="M12 15.5V19" />
        </svg>
      </div>
      <span className="logo-text">insider<span>living</span></span>
    </Link>
  )
}
