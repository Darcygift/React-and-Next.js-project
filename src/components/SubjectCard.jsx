import { Icon } from './Icons.jsx'

export function ProgressBar({ value, color, label }) {
  const clamped = Math.max(0, Math.min(100, value))
  return (
    <div
      className="progress-track"
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label || `${clamped}% mastery`}
    >
      <div className="progress-fill" style={{ width: `${clamped}%`, background: color }} />
    </div>
  )
}

export function SubjectCard({ subject, stats, questionCount, onStart }) {
  const mastery = stats?.bestPercent || 0
  const attempts = stats?.attempts || 0
  const statusLabel =
    attempts === 0 ? 'Not started' : mastery === 100 ? 'Mastered' : `${mastery}% best`

  return (
    <article className="subject-card">
      <div className="subject-card-top">
        <div
          className="subject-icon"
          style={{ background: `${subject.color}1a`, color: subject.color }}
        >
          <Icon name={subject.icon} size={22} />
        </div>
        <span className="subject-category">{subject.category}</span>
      </div>

      <h3>{subject.name}</h3>
      <p>{subject.detail}</p>

      <div className="subject-meta">
        <span>{Math.min(5, questionCount)} / quiz · {questionCount} total</span>
        <span>{attempts === 0 ? 'Ready' : `${attempts} ${attempts === 1 ? 'session' : 'sessions'}`}</span>
      </div>

      <ProgressBar
        value={mastery}
        color={subject.color}
        label={`${subject.name} ${mastery}% best score`}
      />

      <div className="subject-footer">
        <span className={mastery === 100 ? 'mastery-complete' : ''}>{statusLabel}</span>
        <button type="button" onClick={() => onStart(subject)}>
          {attempts === 0 ? 'Start' : 'Practice'}
        </button>
      </div>
    </article>
  )
}
