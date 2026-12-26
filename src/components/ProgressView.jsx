import { useState } from 'react'
import { formatRelativeTime, getDisplayStreak } from '../utils/storage.js'
import { Icon } from './Icons.jsx'
import { ProgressBar } from './SubjectCard.jsx'

export function ProgressView({ subjects, progress, onStart, onResetProgress }) {
  const [confirmReset, setConfirmReset] = useState(false)

  const streak = getDisplayStreak(progress)
  const totalSessions = progress.history.length
  const totalCorrect = Object.values(progress.subjects).reduce(
    (sum, s) => sum + (s.totalCorrect || 0),
    0,
  )
  const totalAnswered = Object.values(progress.subjects).reduce(
    (sum, s) => sum + (s.totalAnswered || 0),
    0,
  )
  const accuracy = totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0
  const avgMastery = Math.round(
    subjects.reduce((sum, sub) => sum + (progress.subjects[sub.id]?.bestPercent || 0), 0) /
      subjects.length,
  )

  return (
    <main className="home-page">
      <section className="page-title page-title-row">
        <div>
          <p className="eyebrow">Your progress</p>
          <h1>Learning analytics</h1>
        </div>
        {totalSessions > 0 &&
          (confirmReset ? (
            <div className="reset-confirm">
              <span>Clear all saved progress?</span>
              <button
                type="button"
                className="danger-button"
                onClick={() => {
                  onResetProgress()
                  setConfirmReset(false)
                }}
              >
                Confirm reset
              </button>
              <button
                type="button"
                className="ghost-button"
                onClick={() => setConfirmReset(false)}
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="secondary-button"
              onClick={() => setConfirmReset(true)}
            >
              Reset progress
            </button>
          ))}
      </section>

      <section className="stats-grid" aria-label="Overall statistics">
        <article className="stat-card">
          <span className="stat-label">Average mastery</span>
          <strong>{avgMastery}%</strong>
          <small>Across {subjects.length} subjects</small>
        </article>
        <article className="stat-card">
          <span className="stat-label">Overall accuracy</span>
          <strong>{accuracy}%</strong>
          <small>
            {totalCorrect} / {totalAnswered} answered right
          </small>
        </article>
        <article className="stat-card">
          <span className="stat-label">Sessions completed</span>
          <strong>{totalSessions}</strong>
          <small>Saved in this browser</small>
        </article>
        <article className="stat-card">
          <span className="stat-label">Active streak</span>
          <strong>{streak}</strong>
          <small>{streak === 1 ? 'day in a row' : 'days in a row'}</small>
        </article>
      </section>

      <div className="progress-layout">
        <section className="panel-card">
          <div className="panel-head">
            <h2>Subject breakdown</h2>
          </div>
          <div className="breakdown-list">
            {subjects.map((subject) => {
              const stats = progress.subjects[subject.id]
              const best = stats?.bestPercent || 0
              const attempts = stats?.attempts || 0
              return (
                <div key={subject.id} className="breakdown-row">
                  <div
                    className="breakdown-icon"
                    style={{ background: `${subject.color}1a`, color: subject.color }}
                  >
                    <Icon name={subject.icon} size={18} />
                  </div>
                  <div className="breakdown-body">
                    <div className="breakdown-title">
                      <strong>{subject.name}</strong>
                      <span>
                        {attempts === 0 ? 'Not started' : `${best}% best · ${attempts} tries`}
                      </span>
                    </div>
                    <ProgressBar value={best} color={subject.color} />
                  </div>
                  <button
                    type="button"
                    className="mini-button"
                    onClick={() => onStart(subject)}
                  >
                    Practice
                  </button>
                </div>
              )
            })}
          </div>
        </section>

        <section className="panel-card">
          <div className="panel-head">
            <h2>Recent activity</h2>
          </div>
          {progress.history.length === 0 ? (
            <div className="empty-state">
              <p>No quizzes completed yet.</p>
              <button
                type="button"
                className="primary-button"
                onClick={() => onStart(subjects[0])}
              >
                Start your first quiz
              </button>
            </div>
          ) : (
            <div className="activity-list">
              {progress.history.slice(0, 8).map((entry) => (
                <div key={entry.id} className="activity-item">
                  <div>
                    <strong>{entry.subjectName}</strong>
                    <span>{formatRelativeTime(entry.timestamp)}</span>
                  </div>
                  <span
                    className={`score-chip ${entry.percent >= 70 ? 'good' : 'needs-work'}`}
                  >
                    {entry.score}/{entry.total} ({entry.percent}%)
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}
