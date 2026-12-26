// Reusable progress bar component used on Dashboard and Quiz pages.

export default function ProgressBar({ value = 0, barColor = 'bg-indigo-600', label }) {
  const safeValue = Math.max(0, Math.min(100, Math.round(value)))

  return (
    <div
      className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
      role="progressbar"
      aria-valuenow={safeValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label || `${safeValue}% complete`}
    >
      <div
        className={`h-full rounded-full transition-all duration-300 ${barColor}`}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  )
}
