import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Search, User, Plus, Menu } from 'lucide-react'
import Logo from './Logo'

export default function Header({ user, onAuthClick }) {
  const [searchQuery, setSearchQuery] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`)
    }
  }

  const scrollToSection = (e, sectionId) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        const el = document.getElementById(sectionId)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      const el = document.getElementById(sectionId)
      if (el) el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header className="header">
      <div className="header-inner">
        <div className="header-left">
          <Logo />
          <nav className="header-nav">
            <a href="#hero" onClick={(e) => scrollToSection(e, 'hero')}>
              Home
            </a>
            <a href="#explore" onClick={(e) => scrollToSection(e, 'explore')}>
              Explore
            </a>
            <a href="#trending" onClick={(e) => scrollToSection(e, 'trending')}>
              Trending
            </a>
          </nav>
        </div>

        <form className="search-bar" onSubmit={handleSearch}>
          <Search size={16} className="search-icon" />
          <input
            type="text"
            placeholder="Search buildings, addresses, neighborhoods..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <span className="search-kbd">/</span>
        </form>

        <div className="header-right">
          {user ? (
            <>
              <Link to="/profile" className="btn btn-ghost btn-icon" data-tooltip="Profile">
                <User size={18} />
              </Link>
            </>
          ) : (
            <>
              <button className="btn btn-secondary" onClick={() => onAuthClick('login')}>
                Log In
              </button>
              <button className="btn btn-primary" onClick={() => onAuthClick('signup')}>
                Sign Up
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
