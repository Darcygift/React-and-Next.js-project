'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { getCurrentUser } from '@/utils/storage'

export default function HomeAccountAction() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    setUser(getCurrentUser())
  }, [])

  if (user) {
    return (
      <Link
        href="/dashboard"
        className="rounded-xl px-5 py-3 text-sm font-semibold text-indigo-100 underline-offset-4 hover:underline"
      >
        Open my dashboard
      </Link>
    )
  }

  return (
    <Link
      href="/register"
      className="rounded-xl px-5 py-3 text-sm font-semibold text-indigo-100 underline-offset-4 hover:underline"
    >
      Create free account
    </Link>
  )
}
