import { NextResponse } from 'next/server'
import { subjects } from '@/data/subjects'
import { getQuestionsBySubject } from '@/data/questions'

// Optional Route Handler example (GET /api/subjects).
// Returns the list of subjects and how many questions each one has as JSON.
export async function GET() {
  const payload = subjects.map((subject) => ({
    id: subject.id,
    name: subject.name,
    category: subject.category,
    shortDesc: subject.shortDesc,
    topicCount: subject.topics.length,
    questionCount: getQuestionsBySubject(subject.id).length,
  }))

  return NextResponse.json({
    totalSubjects: payload.length,
    subjects: payload,
  })
}
