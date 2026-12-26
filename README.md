# StudyNest — Smart School Platform

A fast, focused learning web app built with **React 19** and **Vite 8**. Practice across 8 subjects with instant feedback, keyboard shortcuts, mastery tracking, daily goals, streaks, and dark mode.

## Features

- **8 Subjects & 80 Practice Questions:** Blockchain, Flutter, NoSQL, Physics, Mathematics, Science, English, and Social Studies — 10 questions each with explanations.
- **Fresh Non-Repeating Quizzes:** Every session pulls a new shuffled set of 5 questions that avoids the ones you just answered, shuffles answer choices, and lets you swap to a **New set** / **New questions** anytime.
- **Interactive Quiz Flow:** Progress bar, keyboard shortcuts (`1`–`4` to select, `Enter` to check/advance), instant feedback, question-by-question review, and **Retry missed** mode.
- **Real Progress Tracking:** Persistent per-subject best scores, attempt counts, accuracy, recent session history, daily goal counter, and active day streaks saved in `localStorage`.
- **Search, Filter & Sort:** Quickly filter subjects by category (`Technology`, `STEM`, `Humanities`), search by topic, or sort by mastery or name.
- **Profile & Theme Controls:** Multi-account local demo authentication with show/hide password, one-click demo login, profile menu, and light/dark mode toggle.
- **Accessible & Responsive:** Clean focus rings, ARIA labels/live regions, semantic controls, and mobile-friendly layouts.

## Project Structure

```text
src/
├── components/
│   ├── AuthView.jsx       # Login, signup, and demo access
│   ├── Icons.jsx          # Minimalist inline SVG icon set
│   ├── Navbar.jsx         # Sticky navigation, theme toggle, profile menu
│   ├── ProgressView.jsx   # Mastery analytics, history, and reset control
│   ├── QuizView.jsx       # Interactive quiz, review screen, shortcuts
│   └── SubjectCard.jsx    # Subject card and shared progress bar
├── data/
│   └── curriculum.js      # Subjects, question bank, daily goal config
├── utils/
│   └── storage.js         # Safe localStorage helpers, streak & date utils
├── App.jsx                # Root app shell and view orchestration
├── App.css                # Component and layout styles
└── index.css              # Design tokens and light/dark theme variables
```

## Getting Started

```bash
npm install
npm run dev
```

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build production assets into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint checks |

## Notes

Accounts and learning progress are stored locally in the browser (`localStorage`) for demo convenience — no backend server is required.
