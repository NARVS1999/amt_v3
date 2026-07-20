"use client"

import { AdminHeader } from "@/components/admin-header"
import { AdminSidebar } from "@/components/admin-sidebar"
import { fetchUser, type User } from "@/lib/auth"
import { AdminContext } from "@/lib/admin-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const router = useRouter()
  const [checking, setChecking] = useState(true)
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    let cancelled = false

    fetchUser()
      .then((u) => { if (!cancelled) setUser(u) })
      .catch(() => { if (!cancelled) router.push("/login") })
      .finally(() => { if (!cancelled) setChecking(false) })

    return () => { cancelled = true }
  }, [router])

  if (checking) {
    return null
  }

  return (
    <AdminContext value={{ user }}>
      <div className="flex min-h-screen flex-col">
        <AdminHeader />
        <div className="flex flex-1">
          <AdminSidebar />
          <main className="flex-1 p-6 lg:p-8">{children}</main>
        </div>
        <div className="h-1 bg-vermillion" />
      </div>
    </AdminContext>
  )
}
