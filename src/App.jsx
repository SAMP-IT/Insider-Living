import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import AuthModal from './components/AuthModal'
import HomePage from './pages/HomePage'
import BuildingPage from './pages/BuildingPage'
import ExplorePage from './pages/ExplorePage'
import SearchPage from './pages/SearchPage'
import ProfilePage from './pages/ProfilePage'
import AboutPage from './pages/AboutPage'

export default function App() {
  const [user, setUser] = useState(null)
  const [authModal, setAuthModal] = useState(null) // null | 'login' | 'signup'

  const handleAuth = ({ username }) => {
    setUser({ username })
    setAuthModal(null)
  }

  const handleLogout = () => {
    setUser(null)
  }

  return (
    <>
      <Header
        user={user}
        onAuthClick={(mode) => setAuthModal(mode)}
      />

      <Routes>
        <Route
          path="/"
          element={<HomePage user={user} onAuthClick={(mode) => setAuthModal(mode)} />}
        />
        <Route
          path="/building/:id"
          element={<BuildingPage user={user} onAuthClick={(mode) => setAuthModal(mode)} />}
        />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route
          path="/profile"
          element={<ProfilePage user={user} onLogout={handleLogout} />}
        />
        <Route path="/about" element={<AboutPage />} />
      </Routes>

      <Footer />

      {authModal && (
        <AuthModal
          mode={authModal}
          onClose={() => setAuthModal(null)}
          onAuth={handleAuth}
          onToggleMode={() => setAuthModal(authModal === 'login' ? 'signup' : 'login')}
        />
      )}
    </>
  )
}
