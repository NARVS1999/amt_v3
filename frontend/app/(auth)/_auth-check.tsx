"use client"

import { fetchUser } from "@/lib/auth"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function AuthCheck({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    let cancelled = false

    fetchUser()
      .then(() => {
        if (!cancelled) router.replace("/admin/posts")
      })
      .catch(() => {
        if (!cancelled) setChecking(false)
      })

    return () => { cancelled = true }
  }, [router])

  if (checking) return null

  return <>{children}</>
}
