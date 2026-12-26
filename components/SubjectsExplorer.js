'use client' // Needed because search and category filter use useState

import { useState } from 'react'
import SubjectCard from '@/components/SubjectCard'

export default function SubjectsExplorer({ subjects, questionCounts }) {
  const [searchText, setSearchText] = useState('')
  const [category, setCategory] = useState('All')

  const categories = ['All', ...new Set(subjects.map((item) => item.category))]

  const filtered = subjects.filter((subject) => {
    const query = searchText.trim().toLowerCase()
    const matchesCategory = category === 'All' || subject.category === category
    const matchesQuery =
      query === '' ||
      subject.name.toLowerCase().includes(query) ||
      subject.shortDesc.toLowerCase().includes(query) ||
      subject.topics.some((topic) => topic.title.toLowerCase().includes(query))

    return matchesCategory && matchesQuery
  })

  return (
    <div className="space-y-6">
      {/* Search box and category buttons */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <input
          type="search"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="Search subjects or topics..."
          aria-label="Search subjects or topics"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 sm:max-w-sm"
        />

        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">No subjects matched “{searchText}”.</p>
          <button
            type="button"
            onClick={() => {
              setSearchText('')
              setCategory('All')
            }}
            className="mt-3 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              questionCount={questionCounts[subject.id] || 0}
            />
          ))}
        </div>
      )}
    </div>
  )
}
