'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { getSessionFromStorage } from '@/lib/auth'

export default function Page() {
  const router = useRouter()

  useEffect(() => {
    const session = getSessionFromStorage()
    if (session) {
      router.push('/dashboard')
    } else {
      router.push('/login')
    }
  }, [router])

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="text-center">
        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto" />
        <p className="mt-4 text-muted-foreground">Loading...</p>
      </div>
    </div>
  )
}
