'use client' // Needed because dashboard reads saved user and quiz results from localStorage

import Link from 'next/link'
import { useEffect, useState } from 'react'
import ProgressBar from '@/components/ProgressBar'
import { subjects } from '@/data/subjects'
import {
  clearQuizResults,
  getCurrentUser,
  getFollowedSubjects,
  getQuizResults,
} from '@/utils/storage'

export default function DashboardPage() {
  const [user, setUser] = useState(null)
  const [followedIds, setFollowedIds] = useState([])
  const [results, setResults] = useState([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setUser(getCurrentUser())
    setFollowedIds(getFollowedSubjects())
    setResults(getQuizResults())
    setLoaded(true)
  }, [])

  function handleResetHistory() {
    clearQuizResults()
    setResults([])
  }

  const followedSubjects = subjects.filter((s) => followedIds.includes(s.id))
  const totalQuizzes = results.length
  const averageScore =
    totalQuizzes > 0
      ? Math.round(results.reduce((sum, item) => sum + item.scorePercent, 0) / totalQuizzes)
      : 0

  function bestScoreFor(subjectId) {
    const matches = results.filter((item) => item.subjectId === subjectId)
    if (matches.length === 0) return 0
    return Math.max(...matches.map((item) => item.scorePercent))
  }

  function formatDate(isoString) {
    return new Date(isoString).toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  if (!loaded) {
    return <p className="py-12 text-center text-sm text-slate-600">Loading your dashboard...</p>
  }

  return (
    <div className="space-y-8">
      {/* Greeting header */}
      <section className="flex flex-col gap-4 rounded-3xl bg-indigo-600 p-6 text-white shadow-md sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-indigo-100">
            Student dashboard
          </p>
          <h1 className="mt-1 text-3xl font-extrabold">
            {user ? `Welcome back, ${user.name}` : 'Welcome, Student'}
          </h1>
          <p className="mt-1 text-sm text-indigo-100">
            {user
              ? `Signed in as ${user.email}`
              : 'Log in or register to personalize your StudyNest account.'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {!user && (
            <Link
              href="/login"
              className="rounded-xl bg-white px-4 py-2 text-sm font-bold text-indigo-700 hover:bg-indigo-50"
            >
              Log in
            </Link>
          )}
          <Link
            href="/quiz"
            className="rounded-xl border border-white/40 bg-white/10 px-4 py-2 text-sm font-bold text-white hover:bg-white/20"
          >
            Take a quiz
          </Link>
        </div>
      </section>

      {/* Summary numbers */}
      <section className="grid gap-4 sm:grid-cols-3">
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Followed subjects
          </p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">{followedSubjects.length}</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Quizzes completed
          </p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">{totalQuizzes}</p>
        </article>
        <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Average score</p>
          <p className="mt-2 text-3xl font-extrabold text-slate-900">{averageScore}%</p>
        </article>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Subjects followed and best scores */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">Your subjects &amp; progress</h2>
            <Link href="/subjects" className="text-xs font-semibold text-indigo-600 hover:underline">
              Manage
            </Link>
          </div>

          <div className="mt-4 space-y-4">
            {subjects.map((subject) => {
              const best = bestScoreFor(subject.id)
              const isFollowed = followedIds.includes(subject.id)
              return (
                <div key={subject.id} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <Link
                      href={`/subjects/${subject.id}`}
                      className="font-semibold text-slate-900 hover:text-indigo-600"
                    >
                      {subject.name}{' '}
                      {isFollowed && (
                        <span className="ml-1 rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700">
                          Following
                        </span>
                      )}
                    </Link>
                    <span className="text-xs font-semibold text-slate-500">{best}% best</span>
                  </div>
                  <ProgressBar
                    value={best}
                    barColor={subject.barColor}
                    label={`${subject.name} best score ${best}%`}
                  />
                </div>
              )
            })}
          </div>
        </section>

        {/* Saved quiz results history */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">Quiz results history</h2>
            {results.length > 0 && (
              <button
                type="button"
                onClick={handleResetHistory}
                className="text-xs font-semibold text-rose-600 hover:underline"
              >
                Clear history
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center">
              <p className="text-sm text-slate-600">No quiz results saved yet.</p>
              <Link
                href="/quiz"
                className="mt-3 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Start your first quiz
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {results.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-bold text-slate-900">{item.subjectName}</p>
                    <p className="text-xs text-slate-500">{formatDate(item.date)}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      item.scorePercent >= 70
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {item.correct}/{item.total} ({item.scorePercent}%)
                  </span>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
