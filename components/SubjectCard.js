import Link from 'next/link'

// Reusable card component to show one subject inside lists and grids.

export default function SubjectCard({ subject, questionCount = 10 }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between gap-2">
        <span
          className={`grid h-10 w-10 place-items-center rounded-xl text-base font-bold ${subject.badgeClass}`}
        >
          {subject.name.charAt(0)}
        </span>
        <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
          {subject.category}
        </span>
      </div>

      <h3 className="mt-4 text-lg font-bold text-slate-900">{subject.name}</h3>
      <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-600">{subject.shortDesc}</p>

      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span>{subject.topics.length} topics</span>
        <span>{questionCount} questions</span>
      </div>

      <div className="mt-4 flex gap-2">
        <Link
          href={`/subjects/${subject.id}`}
          className="flex-1 rounded-lg bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white hover:bg-indigo-700"
        >
          Open subject
        </Link>
        <Link
          href={`/quiz?subject=${subject.id}`}
          className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100"
        >
          Quiz
        </Link>
      </div>
    </article>
  )
}
