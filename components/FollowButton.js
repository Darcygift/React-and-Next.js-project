'use client' // Needed because following a subject reads and updates localStorage

import { useEffect, useState } from 'react'
import { getFollowedSubjects, toggleFollowedSubject } from '@/utils/storage'

export default function FollowButton({ subjectId }) {
  const [isFollowing, setIsFollowing] = useState(false)

  useEffect(() => {
    setIsFollowing(getFollowedSubjects().includes(subjectId))
  }, [subjectId])

  function handleClick() {
    const updated = toggleFollowedSubject(subjectId)
    setIsFollowing(updated.includes(subjectId))
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`rounded-lg border px-4 py-2 text-sm font-semibold transition ${
        isFollowing
          ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
      }`}
    >
      {isFollowing ? 'Following ✓' : 'Follow subject'}
    </button>
  )
}
