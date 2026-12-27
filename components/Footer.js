import Link from 'next/link'

// Shared footer rendered inside app/layout.js so it appears on every page.

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:px-6">
        <p className="text-center sm:text-left">
          <span className="font-semibold text-slate-900">StudyNest</span> — Built by Irakoze Gift
          Darcy ({year})
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-4" aria-label="Footer navigation">
          <Link href="/subjects" className="hover:text-indigo-600">
            Subjects
          </Link>
          <Link href="/practice" className="hover:text-indigo-600">
            Practice
          </Link>
          <Link href="/quiz" className="hover:text-indigo-600">
            Quiz
          </Link>
          <Link href="/dashboard" className="hover:text-indigo-600">
            Dashboard
          </Link>
          <Link href="/#about-us" className="hover:text-indigo-600">
            About us
          </Link>
          <Link href="/#contact" className="hover:text-indigo-600">
            Contact
          </Link>
          <Link href="/#help" className="hover:text-indigo-600">
            Help
          </Link>
        </nav>
      </div>
    </footer>
  )
}
