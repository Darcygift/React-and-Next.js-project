import { useCallback, useEffect, useState } from 'react'
import { Icon } from './Icons.jsx'
import { ProgressBar } from './SubjectCard.jsx'

export function QuizView({
  subject,
  initialQuestions,
  totalBankCount,
  onRequestNewSet,
  onComplete,
  onExit,
}) {
  const [activeQuestions, setActiveQuestions] = useState(initialQuestions)
  const [isRetryMode, setIsRetryMode] = useState(false)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState([])
  const [finished, setFinished] = useState(false)
  const [recorded, setRecorded] = useState(false)

  const question = activeQuestions[questionIndex]
  const isCorrect = selected === question?.answer
  const progressValue = finished
    ? 100
    : Math.round(((questionIndex + (submitted ? 1 : 0)) / activeQuestions.length) * 100)

  const submitAnswer = useCallback(() => {
    if (!selected || submitted || !question) return
    const correct = selected === question.answer
    setSubmitted(true)
    setAnswers((prev) => [
      ...prev,
      {
        prompt: question.prompt,
        selected,
        answer: question.answer,
        explanation: question.explanation,
        correct,
        question,
      },
    ])
    if (correct) {
      setScore((prev) => prev + 1)
    }
  }, [selected, submitted, question])

  const nextQuestion = useCallback(() => {
    if (!submitted) return
    if (questionIndex === activeQuestions.length - 1) {
      setFinished(true)
      if (!recorded && !isRetryMode) {
        onComplete({
          subjectId: subject.id,
          subjectName: subject.name,
          score,
          total: activeQuestions.length,
        })
        setRecorded(true)
      }
      return
    }
    setQuestionIndex((index) => index + 1)
    setSelected('')
    setSubmitted(false)
  }, [
    submitted,
    questionIndex,
    activeQuestions.length,
    recorded,
    isRetryMode,
    onComplete,
    subject.id,
    subject.name,
    score,
  ])

  useEffect(() => {
    if (finished || !question) return
    function handleKeyDown(event) {
      if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') return
      const key = event.key
      if (!submitted && ['1', '2', '3', '4'].includes(key)) {
        const idx = Number(key) - 1
        if (question.choices[idx]) {
          setSelected(question.choices[idx])
        }
      } else if (key === 'Enter' && event.target.tagName !== 'BUTTON') {
        if (!submitted && selected) {
          event.preventDefault()
          submitAnswer()
        } else if (submitted) {
          event.preventDefault()
          nextQuestion()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [finished, question, submitted, selected, submitAnswer, nextQuestion])

  function resetState(subset, retryFlag) {
    setActiveQuestions(subset)
    setIsRetryMode(retryFlag)
    setQuestionIndex(0)
    setSelected('')
    setSubmitted(false)
    setScore(0)
    setAnswers([])
    setFinished(false)
    setRecorded(false)
  }

  function handleNewQuestions() {
    const excludePrompts = activeQuestions.map((q) => q.prompt)
    const fresh = onRequestNewSet(excludePrompts)
    resetState(fresh, false)
  }

  if (finished) {
    const percent = Math.round((score / activeQuestions.length) * 100)
    const missed = answers.filter((entry) => !entry.correct).map((entry) => entry.question)
    const headline =
      percent === 100 ? 'Perfect score!' : percent >= 70 ? 'Great job!' : 'Good practice!'

    return (
      <main className="quiz-page">
        <section className="quiz-card result-card">
          <div className="result-mark" style={{ background: subject.color }}>
            <Icon name={percent >= 70 ? 'trophy' : 'check'} size={30} />
          </div>
          <p className="eyebrow">
            {subject.name} {isRetryMode ? 'review' : 'complete'}
          </p>
          <h1>{headline}</h1>
          <p className="result-summary">
            You answered <strong>{score}</strong> out of <strong>{activeQuestions.length}</strong>{' '}
            correctly (<strong>{percent}%</strong>).
          </p>

          <div className="result-actions">
            {missed.length > 0 && (
              <button
                type="button"
                className="secondary-button"
                onClick={() => resetState(missed, true)}
              >
                <Icon name="refresh" size={16} />
                <span>Retry {missed.length} missed</span>
              </button>
            )}
            <button type="button" className="primary-button" onClick={handleNewQuestions}>
              <Icon name="refresh" size={16} />
              <span>New questions</span>
            </button>
            <button type="button" className="ghost-button" onClick={onExit}>
              Back to subjects
            </button>
          </div>

          <div className="review-list">
            <h2>Question review</h2>
            {answers.map((entry, idx) => (
              <article
                key={`${entry.prompt}-${idx}`}
                className={entry.correct ? 'review-item correct' : 'review-item wrong'}
              >
                <div className="review-item-head">
                  <span className="review-badge">
                    <Icon name={entry.correct ? 'check' : 'x'} size={14} />
                  </span>
                  <strong>{entry.prompt}</strong>
                </div>
                <p>
                  {entry.correct ? (
                    <>
                      Your answer: <b>{entry.selected}</b>
                    </>
                  ) : (
                    <>
                      Your answer: <b>{entry.selected}</b> · Correct: <b>{entry.answer}</b>
                    </>
                  )}
                </p>
                <small>{entry.explanation}</small>
              </article>
            ))}
          </div>
        </section>
      </main>
    )
  }

  return (
    <main className="quiz-page">
      <section className="quiz-header">
        <button type="button" className="back-button" onClick={onExit}>
          <Icon name="arrow-left" size={16} />
          <span>Back</span>
        </button>
        <div>
          <p className="eyebrow">{subject.name}</p>
          <span>
            Question {questionIndex + 1} of {activeQuestions.length}
            {!isRetryMode && totalBankCount > activeQuestions.length
              ? ` · Fresh set`
              : isRetryMode
                ? ` · Retry missed`
                : ''}
          </span>
        </div>
        <div className="quiz-header-right">
          {totalBankCount > activeQuestions.length && (
            <button
              type="button"
              className="swap-button"
              onClick={handleNewQuestions}
              title="Swap to a different set of questions"
            >
              <Icon name="refresh" size={14} />
              <span>New set</span>
            </button>
          )}
          <span className="quiz-score-pill">Score: {score}</span>
        </div>
      </section>

      <ProgressBar
        value={progressValue}
        color={subject.color}
        label={`Quiz progress ${progressValue}%`}
      />

      <section className="quiz-card">
        <h1>{question.prompt}</h1>
        <div className="choices" role="radiogroup" aria-label="Answer choices">
          {question.choices.map((choice, index) => {
            const showCorrect = submitted && choice === question.answer
            const showWrong = submitted && choice === selected && choice !== question.answer
            return (
              <button
                type="button"
                role="radio"
                aria-checked={selected === choice}
                key={choice}
                className={`choice ${selected === choice ? 'selected' : ''} ${showCorrect ? 'correct' : ''} ${showWrong ? 'wrong' : ''}`}
                onClick={() => !submitted && setSelected(choice)}
              >
                <span className="choice-key">{index + 1}</span>
                <span className="choice-text">{choice}</span>
                {showCorrect && (
                  <span className="choice-mark">
                    <Icon name="check" size={16} />
                  </span>
                )}
                {showWrong && (
                  <span className="choice-mark">
                    <Icon name="x" size={16} />
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {submitted ? (
          <div className={isCorrect ? 'feedback positive' : 'feedback negative'} aria-live="polite">
            <div>
              <strong>{isCorrect ? 'That’s right!' : 'Not quite.'}</strong>
              <p>{question.explanation}</p>
            </div>
            <button type="button" className="primary-button" onClick={nextQuestion}>
              {questionIndex === activeQuestions.length - 1 ? 'See result' : 'Next question'}
              <Icon name="arrow-right" size={16} />
            </button>
          </div>
        ) : (
          <div className="quiz-actions">
            <span className="quiz-hint">Tip: Press 1–4 to select, Enter to check</span>
            <button
              type="button"
              className="primary-button"
              disabled={!selected}
              onClick={submitAnswer}
            >
              Check answer
            </button>
          </div>
        )}
      </section>
    </main>
  )
}
