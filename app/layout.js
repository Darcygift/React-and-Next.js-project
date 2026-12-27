import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

// Metadata shown in the browser tab
export const metadata = {
  title: 'StudyNest — Smart School Platform',
  description:
    'A student learning platform built with Next.js App Router and Tailwind CSS for subjects, exam practice, quizzes, and progress tracking.',
  icons: {
    icon: '/favicon.svg',
  },
}

// Shared root layout: wraps every page with Navbar and Footer
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-slate-50 text-slate-900 antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
