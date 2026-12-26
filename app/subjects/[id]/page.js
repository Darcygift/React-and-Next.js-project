import Link from 'next/link'
import { notFound } from 'next/navigation'
import FollowButton from '@/components/FollowButton'
import { getSubjectById, subjects } from '@/data/subjects'
import { getQuestionsBySubject } from '@/data/questions'

// Pre-generate static paths for all 8 subjects
export function generateStaticParams() {
  return subjects.map((subject) => ({ id: subject.id }))
}

// Dynamic route: /subjects/[id]
// Shows one subject with at least 3 learning material topics.
export default async function SubjectDetailPage({ params }) {
  const { id } = await params
  const subject = getSubjectById(id)

  if (!subject) {
    notFound()
  }

  const subjectQuestions = getQuestionsBySubject(subject.id)

  return (
    <div className="space-y-8">
      <Link
        href="/subjects"
        className="inline-block text-sm font-semibold text-indigo-600 hover:underline"
      >
        ← Back to all subjects
      </Link>

      {/* Subject banner */}
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <span
              className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${subject.badgeClass}`}
            >
              {subject.category}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              {subject.name}
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
              {subject.overview}
            </p>
          </div>
          <FollowButton subjectId={subject.id} />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/quiz?subject=${subject.id}`}
            className="rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            Take {subject.name} quiz
          </Link>
          <Link
            href={`/practice?subject=${subject.id}`}
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Browse {subjectQuestions.length} practice questions
          </Link>
        </div>
      </section>

      {/* Learning materials (3 topics) */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">
          Learning materials ({subject.topics.length} topics)
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          {subject.topics.map((topic) => (
            <article
              key={topic.title}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-base font-bold text-slate-900">{topic.title}</h3>
              <p className="mt-1 text-xs font-semibold text-indigo-600">{topic.summary}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{topic.content}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
