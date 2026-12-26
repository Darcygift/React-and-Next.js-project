import { useState } from 'react'
import { loadAccounts, saveAccounts, saveUser } from '../utils/storage.js'
import { Icon } from './Icons.jsx'

export function AuthView({ onAuthSuccess, theme, onToggleTheme }) {
  const [authMode, setAuthMode] = useState('login')
  const [authError, setAuthError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  function handleAuth(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim().toLowerCase()
    const password = String(form.get('password') || '')

    if (!email || !password || (authMode === 'signup' && !name)) {
      setAuthError('Please complete all required fields.')
      return
    }

    if (password.length < 6) {
      setAuthError('Password must be at least 6 characters.')
      return
    }

    const accounts = loadAccounts()

    if (authMode === 'signup') {
      if (accounts.some((acc) => acc.email.toLowerCase() === email)) {
        setAuthError('An account with that email already exists. Try logging in.')
        return
      }
      const nextAccounts = [...accounts, { name, email, password }]
      saveAccounts(nextAccounts)
      const sessionUser = { name, email }
      saveUser(sessionUser)
      setAuthError('')
      onAuthSuccess(sessionUser)
      return
    }

    const matched = accounts.find(
      (acc) => acc.email.toLowerCase() === email && acc.password === password,
    )
    if (!matched) {
      setAuthError('Email or password is incorrect. Create an account or try demo mode.')
      return
    }

    const sessionUser = { name: matched.name, email: matched.email }
    saveUser(sessionUser)
    setAuthError('')
    onAuthSuccess(sessionUser)
  }

  function handleDemoLogin() {
    const demoUser = { name: 'Alex Morgan', email: 'demo@studynest.local' }
    saveUser(demoUser)
    onAuthSuccess(demoUser)
  }

  return (
    <main className="auth-page">
      <button
        type="button"
        className="icon-button auth-theme-toggle"
        onClick={onToggleTheme}
        aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={18} />
      </button>

      <section className="auth-brand">
        <div className="brand-mark" aria-hidden="true">S</div>
        <span>StudyNest</span>
      </section>

      <section className="auth-card">
        <p className="eyebrow">Smart school platform</p>
        <h1>{authMode === 'login' ? 'Log in to continue' : 'Create your account'}</h1>
        <p className="auth-copy">
          {authMode === 'login'
            ? 'Pick up your subjects, streaks, and practice history.'
            : 'Track mastery across 8 subjects with focused quizzes.'}
        </p>

        <form onSubmit={handleAuth} noValidate>
          {authMode === 'signup' && (
            <label>
              Full name
              <input
                name="name"
                type="text"
                placeholder="Alex Morgan"
                autoComplete="name"
                required
              />
            </label>
          )}
          <label>
            Email address
            <input
              name="email"
              type="email"
              placeholder="alex@example.com"
              autoComplete="email"
              required
            />
          </label>
          <label>
            Password
            <div className="password-field">
              <input
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="At least 6 characters"
                minLength={6}
                autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                <Icon name={showPassword ? 'eye-off' : 'eye'} size={17} />
              </button>
            </div>
          </label>

          {authError && (
            <p className="auth-error" role="alert">
              {authError}
            </p>
          )}

          <button type="submit" className="auth-submit">
            {authMode === 'login' ? 'Log in' : 'Sign up'}
          </button>
        </form>

        <div className="auth-divider">
          <span>or</span>
        </div>

        <button type="button" className="demo-button" onClick={handleDemoLogin}>
          Continue as Demo Student
        </button>

        <p className="auth-switch">
          {authMode === 'login' ? 'New to StudyNest?' : 'Already have an account?'}
          <button
            type="button"
            onClick={() => {
              setAuthError('')
              setAuthMode(authMode === 'login' ? 'signup' : 'login')
            }}
          >
            {authMode === 'login' ? 'Create account' : 'Log in'}
          </button>
        </p>

        <p className="auth-note">
          Local demo mode: accounts and progress are stored only in this browser.
        </p>
      </section>
    </main>
  )
}
