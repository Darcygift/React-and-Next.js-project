const KEYS = {
  user: 'studynest-user',
  accounts: 'studynest-accounts',
  legacyAccount: 'studynest-account',
  progress: 'studynest-progress',
  seen: 'studynest-seen',
  theme: 'studynest-theme',
}

export function safeParse(raw, fallback) {
  if (!raw) return fallback
  try {
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function loadUser() {
  return safeParse(localStorage.getItem(KEYS.user), null)
}

export function saveUser(user) {
  if (!user) {
    localStorage.removeItem(KEYS.user)
    return
  }
  localStorage.setItem(KEYS.user, JSON.stringify(user))
}

export function loadAccounts() {
  const accounts = safeParse(localStorage.getItem(KEYS.accounts), [])
  if (Array.isArray(accounts) && accounts.length > 0) {
    return accounts
  }
  const legacy = safeParse(localStorage.getItem(KEYS.legacyAccount), null)
  if (legacy && legacy.email) {
    return [legacy]
  }
  return []
}

export function saveAccounts(accounts) {
  localStorage.setItem(KEYS.accounts, JSON.stringify(accounts))
}

export function shuffleArray(items) {
  const copy = [...items]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function seenKey(email) {
  return email ? `${KEYS.seen}:${email.toLowerCase()}` : KEYS.seen
}

export function loadSeenMap(email) {
  const saved = safeParse(localStorage.getItem(seenKey(email)), {})
  return saved && typeof saved === 'object' ? saved : {}
}

export function saveSeenMap(email, map) {
  localStorage.setItem(seenKey(email), JSON.stringify(map))
}

/**
 * Picks a fresh set of questions avoiding the ones seen in previous sessions.
 * Once all questions have been seen, cycles back starting with questions NOT in `excludePrompts`.
 * Also shuffles each question's answer choices so option positions vary.
 */
export function pickFreshQuestions(email, subjectId, bank, count = 5, excludePrompts = []) {
  if (!Array.isArray(bank) || bank.length === 0) return []
  const targetCount = Math.min(count, bank.length)
  const seenMap = loadSeenMap(email)
  const prevSeen = Array.isArray(seenMap[subjectId]) ? seenMap[subjectId] : []
  const seenSet = new Set(prevSeen)
  const excludeSet = new Set(excludePrompts)

  // Prefer questions never seen yet in the current cycle (and not in current/previous excluded set)
  const unseen = shuffleArray(bank.filter((q) => !seenSet.has(q.prompt) && !excludeSet.has(q.prompt)))

  let chosen = unseen.slice(0, targetCount)
  let nextSeenBase = prevSeen

  if (chosen.length < targetCount) {
    // We ran out of unseen questions in this cycle — recycle, avoiding excluded prompts first
    const chosenPrompts = new Set(chosen.map((q) => q.prompt))
    const recycleFresh = shuffleArray(
      bank.filter((q) => !chosenPrompts.has(q.prompt) && !excludeSet.has(q.prompt)),
    )
    const remaining = targetCount - chosen.length
    chosen = [...chosen, ...recycleFresh.slice(0, remaining)]

    // Fallback only if the bank itself is smaller than count + excluded
    if (chosen.length < targetCount) {
      const stillChosen = new Set(chosen.map((q) => q.prompt))
      const fallback = shuffleArray(bank.filter((q) => !stillChosen.has(q.prompt)))
      chosen = [...chosen, ...fallback.slice(0, targetCount - chosen.length)]
    }
    nextSeenBase = []
  }

  const nextSeen = Array.from(new Set([...nextSeenBase, ...chosen.map((q) => q.prompt)]))
  saveSeenMap(email, { ...seenMap, [subjectId]: nextSeen })

  return chosen.map((q) => ({
    ...q,
    choices: shuffleArray(q.choices),
  }))
}

export function clearSeenMap(email) {
  localStorage.removeItem(seenKey(email))
}

export function getDateKey(date = new Date()) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function getGreeting(date = new Date()) {
  const hour = date.getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 18) return 'Good afternoon'
  return 'Good evening'
}

export function formatHeaderDate(date = new Date()) {
  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

export function createEmptyProgress() {
  return {
    subjects: {},
    history: [],
    streak: 0,
    lastActiveDate: null,
  }
}

function progressKey(email) {
  return email ? `${KEYS.progress}:${email.toLowerCase()}` : KEYS.progress
}

export function loadProgress(email) {
  const saved = safeParse(localStorage.getItem(progressKey(email)), null)
  if (!saved || typeof saved !== 'object') {
    return createEmptyProgress()
  }
  return {
    subjects: saved.subjects && typeof saved.subjects === 'object' ? saved.subjects : {},
    history: Array.isArray(saved.history) ? saved.history : [],
    streak: typeof saved.streak === 'number' ? saved.streak : 0,
    lastActiveDate: saved.lastActiveDate || null,
  }
}

export function saveProgress(email, progress) {
  localStorage.setItem(progressKey(email), JSON.stringify(progress))
}

export function computeStreak(currentStreak, lastActiveDate, todayKey = getDateKey()) {
  if (!lastActiveDate) return 1
  if (lastActiveDate === todayKey) return Math.max(currentStreak, 1)

  const today = new Date(`${todayKey}T00:00:00`)
  const last = new Date(`${lastActiveDate}T00:00:00`)
  const diffDays = Math.round((today - last) / (1000 * 60 * 60 * 24))
  if (diffDays === 1) return currentStreak + 1
  return 1
}

export function recordQuizResult(email, { subjectId, subjectName, score, total }) {
  const prev = loadProgress(email)
  const todayKey = getDateKey()
  const percent = total > 0 ? Math.round((score / total) * 100) : 0
  const existing = prev.subjects[subjectId] || {
    bestPercent: 0,
    attempts: 0,
    totalCorrect: 0,
    totalAnswered: 0,
    lastPercent: 0,
  }

  const nextSubject = {
    bestPercent: Math.max(existing.bestPercent, percent),
    attempts: existing.attempts + 1,
    totalCorrect: existing.totalCorrect + score,
    totalAnswered: existing.totalAnswered + total,
    lastPercent: percent,
    lastPracticedAt: new Date().toISOString(),
  }

  const entry = {
    id: `${Date.now()}-${subjectId}`,
    subjectId,
    subjectName,
    score,
    total,
    percent,
    dateKey: todayKey,
    timestamp: new Date().toISOString(),
  }

  const next = {
    subjects: {
      ...prev.subjects,
      [subjectId]: nextSubject,
    },
    history: [entry, ...prev.history].slice(0, 30),
    streak: computeStreak(prev.streak, prev.lastActiveDate, todayKey),
    lastActiveDate: todayKey,
  }

  saveProgress(email, next)
  return next
}

export function getDisplayStreak(progress) {
  if (!progress.lastActiveDate || !progress.streak) return 0
  const todayKey = getDateKey()
  if (progress.lastActiveDate === todayKey) return progress.streak
  const today = new Date(`${todayKey}T00:00:00`)
  const last = new Date(`${progress.lastActiveDate}T00:00:00`)
  const diffDays = Math.round((today - last) / (1000 * 60 * 60 * 24))
  return diffDays === 1 ? progress.streak : 0
}

export function getSessionsToday(progress) {
  const todayKey = getDateKey()
  return progress.history.filter((item) => item.dateKey === todayKey).length
}

export function loadTheme() {
  const saved = localStorage.getItem(KEYS.theme)
  if (saved === 'light' || saved === 'dark') return saved
  return 'light'
}

export function saveTheme(theme) {
  localStorage.setItem(KEYS.theme, theme)
}

export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'ST'
  return parts
    .map((p) => p.charAt(0))
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

export function getFirstName(name = '') {
  const first = name.trim().split(/\s+/)[0]
  return first || 'Student'
}

export function formatRelativeTime(iso) {
  if (!iso) return ''
  const date = new Date(iso)
  const diffSec = Math.floor((Date.now() - date.getTime()) / 1000)
  if (diffSec < 60) return 'Just now'
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return `${diffMin}m ago`
  const diffHours = Math.floor(diffMin / 60)
  if (diffHours < 24) return `${diffHours}h ago`
  const diffDays = Math.floor(diffHours / 24)
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays}d ago`
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}
