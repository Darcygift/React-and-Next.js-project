'use client' // Error boundary must be a Client Component

import Link from 'next/link'

export default function SubjectError({ reset }) {
  return (
    <section className="mx-auto max-w-lg rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
      <h1 className="text-xl font-bold text-slate-900">Could not load this subject</h1>
      <p className="mt-2 text-sm text-slate-600">
        Something went wrong while opening the learning materials.
      </p>
      <div className="mt-5 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Retry
        </button>
        <Link
          href="/subjects"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          All subjects
        </Link>
      </div>
    </section>
  )
}
