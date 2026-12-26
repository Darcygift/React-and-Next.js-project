// Helper functions for saving and reading data in browser localStorage.
// Safe checks stop crashes during server-side rendering in Next.js.

const KEYS = {
  users: 'studynest_users',
  currentUser: 'studynest_current_user',
  results: 'studynest_quiz_results',
  followed: 'studynest_followed_subjects',
  seen: 'studynest_seen_questions',
}

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

function readJson(key, fallback) {
  if (!canUseStorage()) return fallback
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  if (!canUseStorage()) return
  window.localStorage.setItem(key, JSON.stringify(value))
}

// --- User accounts and session ---

export function getUsers() {
  return readJson(KEYS.users, [])
}

export function registerUser({ name, email, password }) {
  const cleanEmail = email.trim().toLowerCase()
  const users = getUsers()
  const alreadyExists = users.some((u) => u.email === cleanEmail)
  if (alreadyExists) {
    return { ok: false, error: 'An account with this email already exists.' }
  }

  const newUser = {
    name: name.trim(),
    email: cleanEmail,
    password,
    createdAt: new Date().toISOString(),
  }

  writeJson(KEYS.users, [...users, newUser])
  const session = { name: newUser.name, email: newUser.email }
  writeJson(KEYS.currentUser, session)
  return { ok: true, user: session }
}

export function loginUser({ email, password }) {
  const cleanEmail = email.trim().toLowerCase()
  const users = getUsers()
  const match = users.find((u) => u.email === cleanEmail && u.password === password)
  if (!match) {
    return { ok: false, error: 'Wrong email or password. Please try again.' }
  }

  const session = { name: match.name, email: match.email }
  writeJson(KEYS.currentUser, session)
  return { ok: true, user: session }
}

export function getCurrentUser() {
  return readJson(KEYS.currentUser, null)
}

export function logoutUser() {
  if (!canUseStorage()) return
  window.localStorage.removeItem(KEYS.currentUser)
}

// --- Followed subjects ---

export function getFollowedSubjects() {
  return readJson(KEYS.followed, ['blockchain', 'flutter', 'mathematics'])
}

export function toggleFollowedSubject(subjectId) {
  const current = getFollowedSubjects()
  const exists = current.includes(subjectId)
  const next = exists ? current.filter((id) => id !== subjectId) : [...current, subjectId]
  writeJson(KEYS.followed, next)
  return next
}

// --- Quiz results and history ---

export function getQuizResults() {
  return readJson(KEYS.results, [])
}

export function saveQuizResult({ subjectId, subjectName, correct, total }) {
  // Marking formula required by the assignment: (correct / total) * 100
  const scorePercent = total > 0 ? Math.round((correct / total) * 100) : 0
  const entry = {
    id: `${Date.now()}-${subjectId}`,
    subjectId,
    subjectName,
    correct,
    total,
    scorePercent,
    date: new Date().toISOString(),
  }

  const updated = [entry, ...getQuizResults()].slice(0, 50)
  writeJson(KEYS.results, updated)
  return updated
}

export function clearQuizResults() {
  if (!canUseStorage()) return
  window.localStorage.removeItem(KEYS.results)
  window.localStorage.removeItem(KEYS.seen)
}

// --- Shuffle and avoid repeating previous quiz questions ---

export function shuffleList(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = copy[i]
    copy[i] = copy[j]
    copy[j] = temp
  }
  return copy
}

export function pickFreshQuizSet(subjectId, allQuestions, size = 5, previousIds = []) {
  const seenMap = readJson(KEYS.seen, {})
  const seenIds = Array.isArray(seenMap[subjectId]) ? seenMap[subjectId] : []
  const seenSet = new Set(seenIds)
  const prevSet = new Set(previousIds)

  // First try questions that were not seen yet
  let pool = shuffleList(allQuestions.filter((q) => !seenSet.has(q.id) && !prevSet.has(q.id)))
  let chosen = pool.slice(0, size)
  let nextSeen = [...seenIds]

  if (chosen.length < size) {
    // Recycle once all questions have been seen, while still avoiding the last set
    const chosenIds = new Set(chosen.map((q) => q.id))
    const recycled = shuffleList(
      allQuestions.filter((q) => !chosenIds.has(q.id) && !prevSet.has(q.id)),
    )
    chosen = [...chosen, ...recycled.slice(0, size - chosen.length)]
    nextSeen = []
  }

  const finalSeen = Array.from(new Set([...nextSeen, ...chosen.map((q) => q.id)]))
  writeJson(KEYS.seen, { ...seenMap, [subjectId]: finalSeen })

  // Shuffle answer choices too so option positions are not always the same
  return chosen.map((q) => ({
    ...q,
    choices: shuffleList(q.choices),
  }))
}
