import { useState } from 'react'
import './App.css'

const subjects = [
  {
    id: 'blockchain',
    name: 'Blockchain',
    detail: 'Distributed ledgers, transactions and consensus',
    color: '#7259e8',
    progress: 68,
  },
  {
    id: 'flutter',
    name: 'Flutter',
    detail: 'Widgets, state and Dart development',
    color: '#2aaf83',
    progress: 54,
  },
  {
    id: 'nosql',
    name: 'NoSQL',
    detail: 'Document, key-value and graph databases',
    color: '#ef805e',
    progress: 81,
  },
  {
    id: 'physics',
    name: 'Physics',
    detail: 'Motion, forces, energy and matter',
    color: '#e6b84a',
    progress: 42,
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    detail: 'Algebra, geometry and arithmetic',
    color: '#4a91d9',
    progress: 62,
  },
]

const questionBank = {
  blockchain: [
    {
      prompt: 'What is a block in a blockchain?',
      choices: ['A database table', 'A collection of transactions', 'A password', 'A smartphone app'],
      answer: 'A collection of transactions',
      explanation: 'A block groups transactions and is linked to the previous block.',
    },
    {
      prompt: 'What is proof of work used for?',
      choices: ['Encrypting images', 'Validating and securing blocks', 'Creating CSS styles', 'Compressing files'],
      answer: 'Validating and securing blocks',
      explanation: 'Proof of work requires network participants to solve a computational challenge.',
    },
  ],
  flutter: [
    {
      prompt: 'Which language is primarily used for Flutter development?',
      choices: ['Kotlin', 'Dart', 'Swift', 'Ruby'],
      answer: 'Dart',
      explanation: 'Flutter applications are primarily written in Dart.',
    },
    {
      prompt: 'What is a StatelessWidget?',
      choices: ['A widget that does not need mutable state', 'A database', 'A network request', 'A device permission'],
      answer: 'A widget that does not need mutable state',
      explanation: 'A StatelessWidget describes a part of the user interface without changing internal state.',
    },
  ],
  nosql: [
    {
      prompt: 'Which category is MongoDB commonly associated with?',
      choices: ['Document database', 'Relational database', 'Spreadsheet', 'Graph-only database'],
      answer: 'Document database',
      explanation: 'MongoDB stores data in flexible JSON-like documents.',
    },
    {
      prompt: 'What does horizontal scaling mean?',
      choices: ['Adding more servers', 'Making one server faster', 'Deleting records', 'Changing the data type'],
      answer: 'Adding more servers',
      explanation: 'Horizontal scaling distributes a database across additional machines.',
    },
  ],
  physics: [
    {
      prompt: 'What is the SI unit of force?',
      choices: ['Joule', 'Newton', 'Watt', 'Pascal'],
      answer: 'Newton',
      explanation: 'Force is measured in newtons.',
    },
    {
      prompt: 'Which quantity is measured in joules?',
      choices: ['Speed', 'Energy', 'Temperature', 'Voltage'],
      answer: 'Energy',
      explanation: 'Energy and work are measured in joules.',
    },
  ],
  mathematics: [
    {
      prompt: 'What is the value of x in the equation 2x + 6 = 14?',
      choices: ['2', '4', '6', '8'],
      answer: '4',
      explanation: 'Subtract 6 from both sides, then divide by 2.',
    },
    {
      prompt: 'Which number is a prime number?',
      choices: ['9', '15', '17', '21'],
      answer: '17',
      explanation: '17 has only two factors: 1 and 17.',
    },
  ],
  science: [
    {
      prompt: 'Which part of a plant is responsible for photosynthesis?',
      choices: ['Roots', 'Leaves', 'Flowers', 'Seeds'],
      answer: 'Leaves',
      explanation: 'Leaves contain chlorophyll, which captures light energy.',
    },
  ],
  english: [
    {
      prompt: 'Which word is the noun in “The bright star shines”?',
      choices: ['bright', 'star', 'shines', 'the'],
      answer: 'star',
      explanation: 'A noun is a person, place, thing or idea.',
    },
  ],
  social: [
    {
      prompt: 'Which imaginary line divides Earth into northern and southern hemispheres?',
      choices: ['Prime Meridian', 'Equator', 'Tropic of Cancer', 'International Date Line'],
      answer: 'Equator',
      explanation: 'The Equator lies at 0 degrees latitude.',
    },
  ],
}

function Navbar({ page, setPage, user, onLogout }) {
  return (
    <header className="navbar">
      <button className="brand" type="button" onClick={() => setPage('home')}>
        <span className="brand-mark">S</span>
        <span>StudyNest</span>
      </button>
      <nav aria-label="Main navigation">
        <button className={page === 'home' ? 'nav-link active' : 'nav-link'} type="button" onClick={() => setPage('home')}>
          Home
        </button>
        <button className={page === 'subjects' ? 'nav-link active' : 'nav-link'} type="button" onClick={() => setPage('subjects')}>
          Subjects
        </button>
      </nav>
      <div className="profile" title="Student profile">
        <button type="button" className="profile-button" onClick={onLogout} title="Log out">
          {user.name
            .split(' ')
            .map((part) => part.charAt(0))
            .join('')
            .slice(0, 2)
            .toUpperCase()}
        </button>
      </div>
    </header>
  )
}

function ProgressBar({ value, color }) {
  return (
    <div className="progress-track" aria-label={`${value}% complete`}>
      <div className="progress-fill" style={{ width: `${value}%`, background: color }} />
    </div>
  )
}

function SubjectCard({ subject, onStart }) {
  return (
    <article className="subject-card">
      <div className="subject-icon" style={{ background: `${subject.color}18`, color: subject.color }}>
        {subject.name.charAt(0)}
      </div>
      <h3>{subject.name}</h3>
      <p>{subject.detail}</p>
      <ProgressBar value={subject.progress} color={subject.color} />
      <div className="subject-footer">
        <span>{subject.progress}% complete</span>
        <button type="button" onClick={() => onStart(subject)}>Practice</button>
      </div>
    </article>
  )
}

function Home({ onStart }) {
  return (
    <main className="home-page">
      <section className="welcome">
        <div>
          <p className="eyebrow">Thursday, 24 December</p>
          <h1>Good morning, Alex</h1>
          <p>Ready for a little progress today?</p>
        </div>
        <div className="streak">
          <strong>5</strong>
          <span>day streak</span>
        </div>
      </section>

      <section className="section-heading">
        <div>
          <p className="eyebrow">Continue learning</p>
          <h2>Popular subjects</h2>
        </div>
        <button type="button" className="text-button">View all</button>
      </section>

      <section className="subject-grid" aria-label="Subjects">
        {subjects.map((subject) => (
          <SubjectCard key={subject.id} subject={subject} onStart={onStart} />
        ))}
      </section>

      <section className="today-card">
        <div>
          <p className="eyebrow">Today’s goal</p>
          <h2>Three quick practice sessions</h2>
          <p>Complete one more to stay on track.</p>
        </div>
        <div className="goal-actions">
          <span><b>2</b> / 3 complete</span>
          <button type="button" onClick={() => onStart(subjects[0])}>Keep going</button>
        </div>
      </section>
    </main>
  )
}

function SubjectList({ onStart }) {
  return (
    <main className="home-page">
      <section className="page-title">
        <p className="eyebrow">Learning library</p>
        <h1>Choose a subject</h1>
      </section>
      <section className="subject-grid" aria-label="All subjects">
        {subjects.map((subject) => (
          <SubjectCard key={subject.id} subject={subject} onStart={onStart} />
        ))}
      </section>
    </main>
  )
}

function Quiz({ subject, onExit }) {
  const questions = questionBank[subject.id]
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selected, setSelected] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)
  const question = questions[questionIndex]
  const isCorrect = selected === question.answer

  function submitAnswer() {
    if (!selected) return
    setSubmitted(true)
    if (isCorrect) {
      const nextScore = score + 1
      setScore(nextScore)
      localStorage.setItem(`score-${subject.id}`, String(nextScore))
    }
  }

  function nextQuestion() {
    if (questionIndex === questions.length - 1) {
      setFinished(true)
      return
    }
    setQuestionIndex((index) => index + 1)
    setSelected('')
    setSubmitted(false)
  }

  if (finished) {
    return (
      <main className="quiz-page">
        <section className="quiz-card result-card">
          <div className="result-mark">✓</div>
          <p className="eyebrow">Session complete</p>
          <h1>Well done!</h1>
          <p>You answered <strong>{score}</strong> out of <strong>{questions.length}</strong> correctly.</p>
          <button type="button" onClick={onExit}>Back to subjects</button>
        </section>
      </main>
    )
  }

  return (
    <main className="quiz-page">
      <section className="quiz-header">
        <button type="button" className="back-button" onClick={onExit}>← Back</button>
        <div>
          <p className="eyebrow">{subject.name}</p>
          <span>Question {questionIndex + 1} of {questions.length}</span>
        </div>
      </section>
      <section className="quiz-card">
        <h1>{question.prompt}</h1>
        <div className="choices">
          {question.choices.map((choice) => {
            const showCorrect = submitted && choice === question.answer
            const showWrong = submitted && choice === selected && choice !== question.answer
            return (
              <button
                type="button"
                key={choice}
                className={`choice ${selected === choice ? 'selected' : ''} ${showCorrect ? 'correct' : ''} ${showWrong ? 'wrong' : ''}`}
                onClick={() => !submitted && setSelected(choice)}
              >
                <span>{choice}</span>
                {showCorrect && <b>✓</b>}
                {showWrong && <b>×</b>}
              </button>
            )
          })}
        </div>
        {submitted ? (
          <div className={isCorrect ? 'feedback positive' : 'feedback negative'}>
            <strong>{isCorrect ? 'That’s right.' : 'Not quite.'}</strong>
            <p>{question.explanation}</p>
            <button type="button" onClick={nextQuestion}>
              {questionIndex === questions.length - 1 ? 'See result' : 'Next question'}
            </button>
          </div>
        ) : (
          <button type="button" className="submit-button" disabled={!selected} onClick={submitAnswer}>
            Check answer
          </button>
        )}
      </section>
    </main>
  )
}

function App() {
  const [page, setPage] = useState('home')
  const [activeSubject, setActiveSubject] = useState(null)
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('studynest-user')
    return savedUser ? JSON.parse(savedUser) : null
  })
  const [authMode, setAuthMode] = useState('login')
  const [authError, setAuthError] = useState('')

  function handleAuth(event) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = String(form.get('name') || '').trim()
    const email = String(form.get('email') || '').trim()
    const password = String(form.get('password') || '')

    if (!email || !password || (authMode === 'signup' && !name)) {
      setAuthError('Please complete all fields.')
      return
    }

    if (authMode === 'signup') {
      const account = { name, email, password }
      localStorage.setItem('studynest-account', JSON.stringify(account))
      localStorage.setItem('studynest-user', JSON.stringify({ name, email }))
      setUser({ name, email })
      setAuthError('')
      return
    }

    const savedAccount = JSON.parse(localStorage.getItem('studynest-account') || 'null')
    if (!savedAccount || savedAccount.email !== email || savedAccount.password !== password) {
      setAuthError('Email or password is incorrect.')
      return
    }

    localStorage.setItem('studynest-user', JSON.stringify({ name: savedAccount.name, email }))
    setUser({ name: savedAccount.name, email })
    setAuthError('')
  }

  function logOut() {
    localStorage.removeItem('studynest-user')
    setUser(null)
    setActiveSubject(null)
    setPage('home')
  }

  if (!user) {
    return (
      <main className="auth-page">
        <section className="auth-brand">
          <div className="brand-mark">S</div>
          <span>StudyNest</span>
        </section>
        <section className="auth-card">
          <p className="eyebrow">Welcome</p>
          <h1>{authMode === 'login' ? 'Log in to continue' : 'Create your account'}</h1>
          <p className="auth-copy">
            {authMode === 'login'
              ? 'Continue your learning and practice sessions.'
              : 'Start learning with simple, focused practice.'}
          </p>
          <form onSubmit={handleAuth}>
            {authMode === 'signup' && (
              <label>
                Full name
                <input name="name" type="text" placeholder="Alex Morgan" autoComplete="name" />
              </label>
            )}
            <label>
              Email address
              <input name="email" type="email" placeholder="alex@example.com" autoComplete="email" />
            </label>
            <label>
              Password
              <input name="password" type="password" placeholder="At least 6 characters" minLength="6" autoComplete={authMode === 'login' ? 'current-password' : 'new-password'} />
            </label>
            {authError && <p className="auth-error">{authError}</p>}
            <button type="submit" className="auth-submit">
              {authMode === 'login' ? 'Log in' : 'Sign up'}
            </button>
          </form>
          <p className="auth-switch">
            {authMode === 'login' ? 'New to StudyNest?' : 'Already have an account?'}
            <button
              type="button"
              onClick={() => {
                setAuthError('')
                setAuthMode(authMode === 'login' ? 'signup' : 'login')
              }}
            >
              {authMode === 'login' ? 'Create account' : 'Log in'}
            </button>
          </p>
        </section>
      </main>
    )
  }

  function startQuiz(subject) {
    setActiveSubject(subject)
  }

  function exitQuiz() {
    setActiveSubject(null)
    setPage('subjects')
  }

  return (
    <div className="app-shell">
      <Navbar user={user} onLogout={logOut} page={page} setPage={(nextPage) => {
        setActiveSubject(null)
        setPage(nextPage)
      }} />
      {activeSubject ? (
        <Quiz subject={activeSubject} onExit={exitQuiz} />
      ) : page === 'subjects' ? (
        <SubjectList onStart={startQuiz} />
      ) : (
        <Home onStart={startQuiz} />
      )}
    </div>
  )
}

export default App
