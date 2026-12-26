import { useEffect, useRef, useState } from 'react'
import { getInitials } from '../utils/storage.js'
import { Icon } from './Icons.jsx'

export function Navbar({ page, setPage, user, onLogout, theme, onToggleTheme, streak }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    function handleOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('keydown', handleEscape)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'subjects', label: 'Subjects' },
    { id: 'progress', label: 'Progress' },
  ]

  return (
    <header className="navbar-wrap">
      <div className="navbar">
        <button className="brand" type="button" onClick={() => setPage('home')}>
          <span className="brand-mark" aria-hidden="true">S</span>
          <span className="brand-text">StudyNest</span>
        </button>

        <nav aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={page === item.id ? 'nav-link active' : 'nav-link'}
              type="button"
              aria-current={page === item.id ? 'page' : undefined}
              onClick={() => setPage(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="icon-button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
          </button>

          <div className="profile-menu-anchor" ref={menuRef}>
            <button
              type="button"
              className="profile-button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label="Account menu"
            >
              {getInitials(user.name)}
            </button>

            {menuOpen && (
              <div className="profile-menu" role="menu">
                <div className="profile-menu-header">
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </div>
                <div className="profile-menu-stat">
                  <Icon name="flame" size={15} />
                  <span>{streak} day streak</span>
                </div>
                <button
                  type="button"
                  role="menuitem"
                  className="profile-menu-item"
                  onClick={() => {
                    setMenuOpen(false)
                    setPage('progress')
                  }}
                >
                  <Icon name="trophy" size={16} />
                  <span>View progress</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="profile-menu-item danger"
                  onClick={() => {
                    setMenuOpen(false)
                    onLogout()
                  }}
                >
                  <Icon name="logout" size={16} />
                  <span>Log out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}
