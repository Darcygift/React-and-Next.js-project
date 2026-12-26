'use client' // Needed for quiz state, event handlers, and saving results to localStorage

import { Suspense, useEffect, useState } from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import ProgressBar from '@/components/ProgressBar'
import QuizQuestion from '@/components/QuizQuestion'
import { subjects, getSubjectById } from '@/data/subjects'
import { getQuestionsBySubject } from '@/data/questions'
import { pickFreshQuizSet, saveQuizResult } from '@/utils/storage'

const SESSION_SIZE = 5

function QuizContent() {
  const searchParams = useSearchParams()
  const initialSubjectId = searchParams.get('subject')
  const validInitial = subjects.some((s) => s.id === initialSubjectId)
    ? initialSubjectId
    : subjects[0].id

  const [subjectId, setSubjectId] = useState(validInitial)
  const [quizQuestions, setQuizQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [scoreInfo, setScoreInfo] = useState(null)
  const [validationMessage, setValidationMessage] = useState('')

  const subject = getSubjectById(subjectId) || subjects[0]

  // Load a fresh non-repeating set whenever the chosen subject changes
  useEffect(() => {
    const bank = getQuestionsBySubject(subjectId)
    setQuizQuestions(pickFreshQuizSet(subjectId, bank, SESSION_SIZE))
    setAnswers({})
    setSubmitted(false)
    setScoreInfo(null)
    setValidationMessage('')
  }, [subjectId])

  const answeredCount = Object.keys(answers).length
  const progressPercent =
    quizQuestions.length > 0 ? Math.round((answeredCount / quizQuestions.length) * 100) : 0

  function handleSelectAnswer(questionId, choice) {
    if (submitted) return
    setAnswers((prev) => ({ ...prev, [questionId]: choice }))
    setValidationMessage('')
  }

  function handleNewQuestions() {
    const previousIds = quizQuestions.map((q) => q.id)
    const bank = getQuestionsBySubject(subjectId)
    setQuizQuestions(pickFreshQuizSet(subjectId, bank, SESSION_SIZE, previousIds))
    setAnswers({})
    setSubmitted(false)
    setScoreInfo(null)
    setValidationMessage('')
  }

  function handleSubmitQuiz() {
    if (quizQuestions.length === 0) return

    if (answeredCount < quizQuestions.length) {
      const remaining = quizQuestions.length - answeredCount
      setValidationMessage(
        `Please answer all questions first (${remaining} left) before submitting.`,
      )
      return
    }

    // Automatic marking: (correct / total) * 100
    let correctCount = 0
    for (const q of quizQuestions) {
      if (answers[q.id] === q.answer) {
        correctCount += 1
      }
    }

    const total = quizQuestions.length
    const percent = Math.round((correctCount / total) * 100)

    saveQuizResult({
      subjectId: subject.id,
      subjectName: subject.name,
      correct: correctCount,
      total,
    })

    setScoreInfo({ correct: correctCount, total, percent })
    setSubmitted(true)
    setValidationMessage('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="space-y-6">
      {/* Header and subject picker */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Interactive quiz
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">{subject.name} quiz</h1>
          <p className="mt-1 text-sm text-slate-600">
            Fresh set of {SESSION_SIZE} questions from the {getQuestionsBySubject(subject.id).length}
            -question bank. Choices are shuffled each time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            aria-label="Choose quiz subject"
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium outline-none focus:border-indigo-500"
          >
            {subjects.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleNewQuestions}
            className="rounded-lg border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-sm font-semibold text-indigo-700 hover:bg-indigo-100"
          >
            New questions
          </button>
        </div>
      </section>

      {/* Result banner after submitting */}
      {submitted && scoreInfo && (
        <section className="rounded-2xl border border-indigo-200 bg-indigo-50 p-6 shadow-sm">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-700">
                Quiz submitted &amp; saved
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
                Your score: {scoreInfo.percent}% ({scoreInfo.correct} / {scoreInfo.total})
              </h2>
              <p className="mt-1 text-sm text-slate-700">
                Formula used: ({scoreInfo.correct} ÷ {scoreInfo.total}) × 100 = {scoreInfo.percent}%
                . Review the marked answers below or try a new set.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleNewQuestions}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Try new questions
              </button>
              <Link
                href="/dashboard"
                className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                View dashboard
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Progress bar */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-600">
          <span>
            Answered {answeredCount} of {quizQuestions.length}
          </span>
          <span>{progressPercent}%</span>
        </div>
        <ProgressBar
          value={progressPercent}
          barColor={submitted ? 'bg-emerald-600' : subject.barColor}
          label="Quiz completion progress"
        />
      </section>

      {/* Questions list */}
      <section className="space-y-4">
        {quizQuestions.map((question, index) => (
          <QuizQuestion
            key={question.id}
            question={question}
            index={index}
            selectedAnswer={answers[question.id] || ''}
            onSelect={(choice) => handleSelectAnswer(question.id, choice)}
            showResult={submitted}
          />
        ))}
      </section>

      {validationMessage && (
        <p className="rounded-xl bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800" role="alert">
          {validationMessage}
        </p>
      )}

      {/* Submit button */}
      {!submitted && quizQuestions.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-600">
            Finished answering? Submit to mark your quiz and save the score.
          </p>
          <button
            type="button"
            onClick={handleSubmitQuiz}
            className="rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-bold text-white hover:bg-indigo-700"
          >
            Submit quiz
          </button>
        </div>
      )}
    </div>
  )
}

export default function QuizPage() {
  return (
    <Suspense
      fallback={<p className="py-10 text-center text-sm text-slate-600">Loading quiz...</p>}
    >
      <QuizContent />
    </Suspense>
  )
}
