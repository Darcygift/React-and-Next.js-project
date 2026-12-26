'use client' // Error boundaries in Next.js App Router must be Client Components

import Link from 'next/link'

export default function Error({ error, reset }) {
  return (
    <section className="mx-auto max-w-lg rounded-2xl border border-rose-200 bg-white p-8 text-center shadow-sm">
      <p className="text-xs font-bold uppercase tracking-wide text-rose-600">Something went wrong</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">Could not load this page</h1>
      <p className="mt-2 text-sm text-slate-600">
        {error?.message || 'An unexpected error happened. Please try again.'}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Try again
        </button>
        <Link
          href="/"
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Go home
        </Link>
      </div>
    </section>
  )
}
