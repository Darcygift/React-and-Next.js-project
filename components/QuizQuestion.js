'use client' // Needed because clicking an option fires an event handler

// Reusable question block used inside the interactive quiz.

export default function QuizQuestion({
  question,
  index,
  selectedAnswer,
  onSelect,
  showResult = false,
}) {
  const isCorrect = selectedAnswer === question.answer

  const difficultyStyles = {
    Easy: 'bg-emerald-50 text-emerald-700',
    Medium: 'bg-amber-50 text-amber-700',
    Hard: 'bg-rose-50 text-rose-700',
  }

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wide text-indigo-600">
          Question {index + 1}
        </span>
        <span
          className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
            difficultyStyles[question.difficulty] || 'bg-slate-100 text-slate-600'
          }`}
        >
          {question.difficulty}
        </span>
      </div>

      <h3 className="mt-2 text-base font-bold text-slate-900 sm:text-lg">{question.prompt}</h3>

      <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {question.choices.map((choice) => {
          const isPicked = selectedAnswer === choice
          const isRightAnswer = choice === question.answer

          let style = 'border-slate-200 bg-white text-slate-800 hover:border-indigo-300 hover:bg-slate-50'
          if (showResult) {
            if (isRightAnswer) {
              style = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold'
            } else if (isPicked && !isRightAnswer) {
              style = 'border-rose-500 bg-rose-50 text-rose-900'
            } else {
              style = 'border-slate-200 bg-slate-50 text-slate-500'
            }
          } else if (isPicked) {
            style = 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold'
          }

          return (
            <button
              key={choice}
              type="button"
              disabled={showResult}
              onClick={() => onSelect(choice)}
              aria-pressed={isPicked}
              className={`flex min-h-[52px] items-center justify-between rounded-xl border-2 px-4 py-2.5 text-left text-sm transition ${style}`}
            >
              <span>{choice}</span>
              {showResult && isRightAnswer && (
                <span className="ml-2 text-xs font-bold text-emerald-700">Correct</span>
              )}
              {showResult && isPicked && !isRightAnswer && (
                <span className="ml-2 text-xs font-bold text-rose-700">Your pick</span>
              )}
            </button>
          )
        })}
      </div>

      {showResult && (
        <div
          className={`mt-4 rounded-xl p-3.5 text-sm ${
            isCorrect ? 'bg-emerald-50 text-emerald-800' : 'bg-rose-50 text-rose-800'
          }`}
        >
          <p className="font-semibold">
            {isCorrect
              ? 'Right answer!'
              : selectedAnswer
                ? `Not quite. The correct answer is: ${question.answer}`
                : `Skipped. The correct answer is: ${question.answer}`}
          </p>
          <p className="mt-1 text-slate-700">{question.explanation}</p>
        </div>
      )}
    </article>
  )
}
