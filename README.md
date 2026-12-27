# StudyNest — Smart School Platform

StudyNest is a student learning web application built with **Next.js (App Router)**, **React**, **JavaScript**, and **Tailwind CSS**. It helps students read subject notes, browse national exam-style practice questions, take quizzes with automatic marking, and track their progress right in the browser using `localStorage`.

## Features

1. **Homepage (`/`)**: Clear overview of StudyNest, quick numbers, three steps to get started, and featured subjects.
2. **Shared Navigation Bar & Footer**: Visible on every page with links to Home, Subjects, Practice, Quiz, Dashboard, and Login. Turns into a mobile menu on small screens.
3. **Login & Registration (`/login`, `/register`)**: Simple forms with input validation and helpful error messages. New accounts and the active session are saved in `localStorage`.
4. **Student Dashboard (`/dashboard`)**: Displays followed subjects, completed quiz count, average score, progress bars per subject, and full quiz results history.
5. **Subjects & Dynamic Learning Materials (`/subjects` and `/subjects/[id]`)**: Browse 8 subjects with search and category filters. Clicking any subject opens its own dynamic route showing 3 learning material topics.
6. **National Exam Practice Questions (`/practice`)**: Browse 80 exam-style questions (10 per subject across 8 subjects) with keyword search, subject filter, difficulty filter (`Easy`, `Medium`, `Hard`), and answer/explanation toggles.
7. **Interactive Quiz (`/quiz`)**: Fresh set of 5 shuffled questions per session that avoids repeating your previous questions, with a **New questions** button to swap sets anytime.
8. **Automatic Quiz Marking**: Submitting calculates `(correct / total) * 100`%, shows your percentage score, and highlights the correct answer and explanation for every question.
9. **Progress Tracking**: Every finished quiz is saved in `localStorage` and shown on the dashboard.
10. **Search & Filtering**: Available on both `/subjects` and `/practice`.
11. **Responsive Design**: Styled with Tailwind CSS utilities so phone, tablet, and desktop layouts fit cleanly with no horizontal scrolling.

## Extra Next.js App Router Concepts Included

- **Server Components by default**: `app/page.js`, `app/subjects/page.js`, and `app/subjects/[id]/page.js` read data directly from `data/`.
- **Client Components (`'use client'`)**: Used where state, `useEffect`, click handlers, or `localStorage` are needed (for example `Navbar`, `QuizQuestion`, `SubjectsExplorer`, login/register, dashboard, practice, and quiz pages).
- **Dynamic route**: `app/subjects/[id]/page.js` with `generateStaticParams()`.
- **Loading & error handling**: `loading.js` and `error.js` files at root and route levels.
- **Route Handler API**: `app/api/subjects/route.js` returns subject counts as JSON at `GET /api/subjects`.

## Technologies Used

- Next.js (App Router)
- React 19
- Plain JavaScript
- Tailwind CSS v4
- Browser `localStorage`

## How to Install and Run Locally

The application runs locally and does not depend on a deployed website or Vercel URL.

1. Clone this repository:
   ```bash
   git clone https://github.com/Darcygift/React-and-Next.js-project.git
   cd React-and-Next.js-project
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

To build for production:
```bash
npm run build
npm start
```

## Deploy to GitHub and Vercel

The GitHub repository contains the source code. To publish updates:

```bash
git add .
git commit -m "Improve StudyNest for production"
git push origin main
```

For the fastest public deployment, import this GitHub repository into [Vercel](https://vercel.com/new),
choose the repository, and use the detected Next.js settings. Vercel will build the project and provide
a public HTTPS URL. Every push to `main` can then deploy automatically.

## Folder Structure

```text
├── app/
│   ├── api/subjects/route.js      # JSON API route handler
│   ├── dashboard/                 # Dashboard page + loading.js
│   ├── login/page.js              # Login form
│   ├── practice/                  # Practice questions + loading.js
│   ├── quiz/                      # Interactive quiz + loading.js
│   ├── register/page.js           # Registration form
│   ├── subjects/
│   │   ├── [id]/                  # Dynamic subject detail + loading/error
│   │   ├── loading.js
│   │   └── page.js                # Subjects list with search & filters
│   ├── error.js                   # Global error boundary
│   ├── globals.css                # Tailwind CSS entry
│   ├── layout.js                  # Shared Navbar + Footer layout
│   ├── loading.js                 # Global loading fallback
│   ├── not-found.js               # 404 page
│   └── page.js                    # Homepage
├── components/
│   ├── FollowButton.js            # Follow/unfollow subject button
│   ├── Footer.js                  # Shared footer
│   ├── Navbar.js                  # Shared responsive navbar
│   ├── ProgressBar.js             # Reusable progress bar
│   ├── QuizQuestion.js            # Reusable quiz question card
│   ├── SubjectCard.js             # Reusable subject card
│   └── SubjectsExplorer.js        # Search and category filter for subjects
├── data/
│   ├── questions.js               # 80 exam-style questions (10 per subject)
│   └── subjects.js                # 8 subjects with 3 study topics each
├── utils/
│   └── storage.js                 # localStorage helpers & fresh quiz picker
├── jsconfig.json
├── next.config.mjs
├── package.json
└── postcss.config.mjs
```

## Author

**Irakoze Gift Darcy**  
GitHub: [@Darcygift](https://github.com/Darcygift)
