'use client' // Needed because this form uses useState and localStorage

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { loginUser } from '@/utils/storage'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    // Simple form validation before checking localStorage
    if (!email.trim() || !password.trim()) {
      setError('Please enter both your email and password.')
      return
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }

    const result = loginUser({ email, password })
    if (!result.ok) {
      setError(result.error)
      return
    }

    setError('')
    router.push('/dashboard')
  }

  return (
    <section className="mx-auto max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">Welcome back</p>
      <h1 className="mt-1 text-2xl font-extrabold text-slate-900">Log in to StudyNest</h1>
      <p className="mt-1 text-sm text-slate-600">
        Sign in with the account saved in your browser to view your dashboard.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="login-email" className="block text-sm font-semibold text-slate-700">
            Email address
          </label>
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="darcy@example.com"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        <div>
          <label htmlFor="login-password" className="block text-sm font-semibold text-slate-700">
            Password
          </label>
          <input
            id="login-password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />
        </div>

        {error && (
          <p className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-700" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
        >
          Log in
        </button>
      </form>

      <p className="mt-5 text-center text-sm text-slate-600">
        Don&apos;t have an account yet?{' '}
        <Link href="/register" className="font-semibold text-indigo-600 hover:underline">
          Register here
        </Link>
      </p>
    </section>
  )
}
