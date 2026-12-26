import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { DAILY_GOAL_TARGET, QUESTION_BANK, QUIZ_SESSION_SIZE, SUBJECTS } from './data/curriculum.js'
import {
  clearSeenMap,
  createEmptyProgress,
  formatHeaderDate,
  formatRelativeTime,
  getDisplayStreak,
  getFirstName,
  getGreeting,
  getSessionsToday,
  loadProgress,
  loadTheme,
  loadUser,
  pickFreshQuestions,
  recordQuizResult,
  saveProgress,
  saveTheme,
  saveUser,
} from './utils/storage.js'
import { AuthView } from './components/AuthView.jsx'
import { Icon } from './components/Icons.jsx'
import { Navbar } from './components/Navbar.jsx'
import { ProgressView } from './components/ProgressView.jsx'
import { QuizView } from './components/QuizView.jsx'
import { ProgressBar, SubjectCard } from './components/SubjectCard.jsx'

function HomeView({ user, progress, onStart, onViewAll }) {
  const streak = getDisplayStreak(progress)
  const sessionsToday = getSessionsToday(progress)
  const goalRemaining = Math.max(0, DAILY_GOAL_TARGET - sessionsToday)
  const goalPercent = Math.min(100, Math.round((sessionsToday / DAILY_GOAL_TARGET) * 100))

  const avgMastery = Math.round(
    SUBJECTS.reduce((sum, s) => sum + (progress.subjects[s.id]?.bestPercent || 0), 0) /
      SUBJECTS.length,
  )

  const recommendedSubject = useMemo(() => {
    return [...SUBJECTS].sort((a, b) => {
      const aBest = progress.subjects[a.id]?.bestPercent || 0
      const bBest = progress.subjects[b.id]?.bestPercent || 0
      return aBest - bBest
    })[0]
  }, [progress])

  const featuredSubjects = SUBJECTS.slice(0, 4)

  return (
    <main className="home-page">
      <section className="welcome">
        <div>
          <p className="eyebrow">{formatHeaderDate()}</p>
          <h1>
            {getGreeting()}, {getFirstName(user.name)}
          </h1>
          <p className="welcome-copy">
            {goalRemaining === 0
              ? 'You reached today’s goal — keep exploring or beat a high score.'
              : `Average mastery: ${avgMastery}%. Complete ${goalRemaining} more ${goalRemaining === 1 ? 'session' : 'sessions'} to hit today’s goal.`}
          </p>
        </div>
        <div className="streak" aria-label={`${streak} day streak`}>
          <strong>{streak}</strong>
          <span>day streak</span>
        </div>
      </section>

      <section className="today-card">
        <div className="today-main">
          <p className="eyebrow">Today’s goal</p>
          <h2>
            {sessionsToday >= DAILY_GOAL_TARGET
              ? 'Daily target complete!'
              : `${DAILY_GOAL_TARGET} quick practice sessions`}
          </h2>
          <ProgressBar
            value={goalPercent}
            color={sessionsToday >= DAILY_GOAL_TARGET ? '#1f9d73' : '#6d54de'}
            label={`Daily goal ${sessionsToday} of ${DAILY_GOAL_TARGET}`}
          />
        </div>
        <div className="goal-actions">
          <span>
            <b>{sessionsToday}</b> / {DAILY_GOAL_TARGET} complete
          </span>
          <button type="button" className="primary-button" onClick={() => onStart(recommendedSubject)}>
            Practice {recommendedSubject.name}
          </button>
        </div>
      </section>

      <section className="section-heading">
        <div>
          <p className="eyebrow">Continue learning</p>
          <h2>Featured subjects</h2>
        </div>
        <button type="button" className="text-button" onClick={onViewAll}>
          View all {SUBJECTS.length}
          <Icon name="arrow-right" size={15} />
        </button>
      </section>

      <section className="subject-grid" aria-label="Featured subjects">
        {featuredSubjects.map((subject) => (
          <SubjectCard
            key={subject.id}
            subject={subject}
            stats={progress.subjects[subject.id]}
            questionCount={QUESTION_BANK[subject.id].length}
            onStart={onStart}
          />
        ))}
      </section>

      {progress.history.length > 0 && (
        <section className="panel-card home-recent">
          <div className="panel-head">
            <h2>Recent sessions</h2>
          </div>
          <div className="activity-list">
            {progress.history.slice(0, 3).map((entry) => (
              <div key={entry.id} className="activity-item">
                <div>
                  <strong>{entry.subjectName}</strong>
                  <span>{formatRelativeTime(entry.timestamp)}</span>
                </div>
                <span className={`score-chip ${entry.percent >= 70 ? 'good' : 'needs-work'}`}>
                  {entry.score}/{entry.total} ({entry.percent}%)
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}

function SubjectListView({ progress, onStart }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('default')

  const categories = ['All', ...new Set(SUBJECTS.map((s) => s.category))]

  const filteredSubjects = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = SUBJECTS.filter((subject) => {
      const matchesCategory = category === 'All' || subject.category === category
      const matchesQuery =
        !q ||
        subject.name.toLowerCase().includes(q) ||
        subject.detail.toLowerCase().includes(q) ||
        subject.category.toLowerCase().includes(q)
      return matchesCategory && matchesQuery
    })

    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name))
    }
    if (sortBy === 'progress-asc') {
      return [...list].sort(
        (a, b) =>
          (progress.subjects[a.id]?.bestPercent || 0) -
          (progress.subjects[b.id]?.bestPercent || 0),
      )
    }
    if (sortBy === 'progress-desc') {
      return [...list].sort(
        (a, b) =>
          (progress.subjects[b.id]?.bestPercent || 0) -
          (progress.subjects[a.id]?.bestPercent || 0),
      )
    }
    return list
  }, [query, category, sortBy, progress])

  return (
    <main className="home-page">
      <section className="page-title">
        <p className="eyebrow">Learning library</p>
        <h1>Choose a subject</h1>
      </section>

      <section className="toolbar" aria-label="Filter and search subjects">
        <label className="search-field">
          <Icon name="search" size={17} />
          <input
            type="search"
            placeholder="Search subjects or topics..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        <div className="filter-chips" role="tablist" aria-label="Category filter">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={category === cat ? 'chip active' : 'chip'}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          className="sort-select"
          aria-label="Sort subjects"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value)}
        >
          <option value="default">Sort: Recommended</option>
          <option value="name">Sort: Name (A–Z)</option>
          <option value="progress-asc">Sort: Needs practice</option>
          <option value="progress-desc">Sort: Highest mastery</option>
        </select>
      </section>

      {filteredSubjects.length === 0 ? (
        <section className="panel-card empty-state">
          <p>No subjects match “{query}”.</p>
          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              setQuery('')
              setCategory('All')
            }}
          >
            Clear filters
          </button>
        </section>
      ) : (
        <section className="subject-grid" aria-label="All subjects">
          {filteredSubjects.map((subject) => (
            <SubjectCard
              key={subject.id}
              subject={subject}
              stats={progress.subjects[subject.id]}
              questionCount={QUESTION_BANK[subject.id].length}
              onStart={onStart}
            />
          ))}
        </section>
      )}
    </main>
  )
}

function App() {
  const [page, setPage] = useState('home')
  const [activeSession, setActiveSession] = useState(null)
  const [user, setUser] = useState(() => loadUser())
  const [progress, setProgress] = useState(() => loadProgress(loadUser()?.email))
  const [theme, setTheme] = useState(() => loadTheme())

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    saveTheme(theme)
  }, [theme])

  function handleAuthSuccess(nextUser) {
    setUser(nextUser)
    setProgress(loadProgress(nextUser.email))
    setPage('home')
    setActiveSession(null)
  }

  function handleLogout() {
    saveUser(null)
    setUser(null)
    setActiveSession(null)
    setPage('home')
  }

  function handleCompleteQuiz(result) {
    const updated = recordQuizResult(user?.email, result)
    setProgress(updated)
  }

  function handleResetProgress() {
    const empty = createEmptyProgress()
    saveProgress(user?.email, empty)
    clearSeenMap(user?.email)
    setProgress(empty)
  }

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  if (!user) {
    return (
      <AuthView
        onAuthSuccess={handleAuthSuccess}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    )
  }

  function startQuiz(subject) {
    const bank = QUESTION_BANK[subject.id]
    const initialQuestions = pickFreshQuestions(
      user?.email,
      subject.id,
      bank,
      QUIZ_SESSION_SIZE,
    )
    setActiveSession({
      id: `${subject.id}-${Date.now()}`,
      subject,
      questions: initialQuestions,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function exitQuiz() {
    setActiveSession(null)
    setPage('subjects')
  }

  return (
    <div className="app-shell">
      <Navbar
        user={user}
        onLogout={handleLogout}
        page={page}
        theme={theme}
        onToggleTheme={toggleTheme}
        streak={getDisplayStreak(progress)}
        setPage={(nextPage) => {
          setActiveSession(null)
          setPage(nextPage)
        }}
      />

      {activeSession ? (
        <QuizView
          key={activeSession.id}
          subject={activeSession.subject}
          initialQuestions={activeSession.questions}
          totalBankCount={QUESTION_BANK[activeSession.subject.id].length}
          onRequestNewSet={(excludePrompts) =>
            pickFreshQuestions(
              user?.email,
              activeSession.subject.id,
              QUESTION_BANK[activeSession.subject.id],
              QUIZ_SESSION_SIZE,
              excludePrompts,
            )
          }
          onComplete={handleCompleteQuiz}
          onExit={exitQuiz}
        />
      ) : page === 'subjects' ? (
        <SubjectListView progress={progress} onStart={startQuiz} />
      ) : page === 'progress' ? (
        <ProgressView
          subjects={SUBJECTS}
          progress={progress}
          onStart={startQuiz}
          onResetProgress={handleResetProgress}
        />
      ) : (
        <HomeView
          user={user}
          progress={progress}
          onStart={startQuiz}
          onViewAll={() => setPage('subjects')}
        />
      )}
    </div>
  )
}

export default App
