'use client' // Needed for search, subject/difficulty filters, and answer toggles

import { Suspense, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { subjects } from '@/data/subjects'
import { questions } from '@/data/questions'

function PracticeContent() {
  const searchParams = useSearchParams()
  const initialSubject = searchParams.get('subject') || 'all'

  const [searchText, setSearchText] = useState('')
  const [selectedSubject, setSelectedSubject] = useState(initialSubject)
  const [difficulty, setDifficulty] = useState('All')
  const [revealedIds, setRevealedIds] = useState({})

  const difficultyOptions = ['All', 'Easy', 'Medium', 'Hard']

  const subjectNames = {}
  for (const s of subjects) {
    subjectNames[s.id] = s.name
  }

  const filtered = questions.filter((q) => {
    const query = searchText.trim().toLowerCase()
    const matchesSubject = selectedSubject === 'all' || q.subjectId === selectedSubject
    const matchesDifficulty = difficulty === 'All' || q.difficulty === difficulty
    const matchesQuery =
      query === '' ||
      q.prompt.toLowerCase().includes(query) ||
      q.explanation.toLowerCase().includes(query) ||
      (subjectNames[q.subjectId] || '').toLowerCase().includes(query)

    return matchesSubject && matchesDifficulty && matchesQuery
  })

  function toggleReveal(id) {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const difficultyBadge = {
    Easy: 'bg-emerald-50 text-emerald-700',
    Medium: 'bg-amber-50 text-amber-700',
    Hard: 'bg-rose-50 text-rose-700',
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
          National exam preparation
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">Practice questions</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Browse {questions.length} exam-style questions across {subjects.length} subjects (10 per
          subject). Search by keyword or filter by subject and difficulty.
        </p>
      </section>

      {/* Search and filters */}
      <section className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-3">
        <input
          type="search"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Search questions or keywords..."
          aria-label="Search practice questions"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />

        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          aria-label="Filter by subject"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500"
        >
          <option value="all">All subjects</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.name}
            </option>
          ))}
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          aria-label="Filter by difficulty"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-indigo-500"
        >
          {difficultyOptions.map((level) => (
            <option key={level} value={level}>
              Difficulty: {level}
            </option>
          ))}
        </select>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-slate-600">
        <p>
          Showing <span className="font-bold text-slate-900">{filtered.length}</span> of{' '}
          {questions.length} questions
        </p>
        {selectedSubject !== 'all' && (
          <Link
            href={`/quiz?subject=${selectedSubject}`}
            className="font-semibold text-indigo-600 hover:underline"
          >
            Take a quiz on {subjectNames[selectedSubject]} →
          </Link>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">No questions matched your filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearchText('')
              setSelectedSubject('all')
              setDifficulty('All')
            }}
            className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((q, index) => {
            const isShown = !!revealedIds[q.id]
            return (
              <article
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                      {subjectNames[q.subjectId]}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        difficultyBadge[q.difficulty] || 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {q.difficulty}
                    </span>
                  </div>
                  <span className="text-xs text-slate-400">#{index + 1}</span>
                </div>

                <h2 className="mt-3 text-base font-bold text-slate-900">{q.prompt}</h2>

                <ul className="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                  {q.choices.map((choice) => (
                    <li
                      key={choice}
                      className={`rounded-lg border px-3 py-2 ${
                        isShown && choice === q.answer
                          ? 'border-emerald-400 bg-emerald-50 font-semibold text-emerald-800'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      {choice}
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => toggleReveal(q.id)}
                  className="mt-4 rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-100"
                >
                  {isShown ? 'Hide answer' : 'Show answer & explanation'}
                </button>

                {isShown && (
                  <div className="mt-3 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900">
                    <p className="font-semibold">Correct answer: {q.answer}</p>
                    <p className="mt-1 text-slate-700">{q.explanation}</p>
                  </div>
                )}
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default function PracticePage() {
  return (
    <Suspense
      fallback={<p className="py-10 text-center text-sm text-slate-600">Loading practice bank...</p>}
    >
      <PracticeContent />
    </Suspense>
  )
}
