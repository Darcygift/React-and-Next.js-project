import Link from 'next/link'
import SubjectCard from '@/components/SubjectCard'
import { subjects } from '@/data/subjects'
import { getQuestionsBySubject } from '@/data/questions'

// Server Component: reads subjects and question counts directly on the server.
export default function HomePage() {
  const featured = subjects.slice(0, 4)

  const steps = [
    {
      num: '1',
      title: 'Create an account',
      text: 'Register or log in so your name, followed subjects, and quiz scores stay saved in your browser.',
    },
    {
      num: '2',
      title: 'Study the topics',
      text: 'Open any subject page to read three short, clear learning topics before testing yourself.',
    },
    {
      num: '3',
      title: 'Practice and take quizzes',
      text: 'Browse exam questions, take fresh shuffled quizzes, get instant marking, and track progress.',
    },
  ]

  return (
    <div className="space-y-12">
      {/* Hero section */}
      <section className="rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 px-6 py-12 text-white shadow-lg sm:px-10 sm:py-16">
        <p className="text-xs font-bold uppercase tracking-widest text-indigo-100">
          Smart School Learning Platform
        </p>
        <h1 className="mt-3 max-w-2xl text-3xl font-extrabold leading-tight sm:text-5xl">
          Learn, practice, and prepare for exams with StudyNest
        </h1>
        <p className="mt-4 max-w-xl text-base text-indigo-100 sm:text-lg">
          Study clear notes across 8 subjects, browse 80 national exam-style questions, take
          interactive quizzes, and see your scores grow on your dashboard.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/subjects"
            className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-indigo-700 shadow hover:bg-indigo-50"
          >
            Browse subjects
          </Link>
          <Link
            href="/quiz"
            className="rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20"
          >
            Start a quiz
          </Link>
          <Link
            href="/register"
            className="rounded-xl px-5 py-3 text-sm font-semibold text-indigo-100 underline-offset-4 hover:underline"
          >
            Create free account
          </Link>
        </div>
      </section>

      {/* Quick numbers */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
          <p className="text-3xl font-extrabold text-indigo-600">{subjects.length}</p>
          <p className="mt-1 text-sm text-slate-600">Subjects with learning materials</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
          <p className="text-3xl font-extrabold text-indigo-600">24</p>
          <p className="mt-1 text-sm text-slate-600">Short study topics (3 per subject)</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
          <p className="text-3xl font-extrabold text-indigo-600">80</p>
          <p className="mt-1 text-sm text-slate-600">Exam-style practice questions</p>
        </div>
      </section>

      {/* How to start */}
      <section className="space-y-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">How to start</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">Three simple steps</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.num}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                {step.num}
              </span>
              <h3 className="mt-3 text-base font-bold text-slate-900">{step.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured subjects */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Start learning
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Featured subjects</h2>
          </div>
          <Link href="/subjects" className="text-sm font-semibold text-indigo-600 hover:underline">
            View all {subjects.length} subjects →
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              questionCount={getQuestionsBySubject(subject.id).length}
            />
          ))}
        </div>
      </section>
    </div>
  )
}
