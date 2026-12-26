import SubjectsExplorer from '@/components/SubjectsExplorer'
import { subjects } from '@/data/subjects'
import { getQuestionsBySubject } from '@/data/questions'

// Server Component: loads subjects and question counts directly on the server.
export default function SubjectsPage() {
  const questionCounts = {}
  for (const subject of subjects) {
    questionCounts[subject.id] = getQuestionsBySubject(subject.id).length
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
          Learning library
        </p>
        <h1 className="mt-1 text-3xl font-extrabold text-slate-900">Subjects &amp; materials</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Pick any subject to read its study topics, or filter by category and keyword to find what
          you need quickly.
        </p>
      </section>

      <SubjectsExplorer subjects={subjects} questionCounts={questionCounts} />
    </div>
  )
}
