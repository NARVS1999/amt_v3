"use client"

import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { logoutUser } from "@/lib/auth"
import { useRouter } from "next/navigation"

export function AdminHeader() {
  const router = useRouter()

  return (
    <>
      <div className="h-px bg-vermillion" />
      <header className="border-b-2 border-rule bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
          <div>
            <span className="font-heading text-display-md font-black tracking-tight text-ink">
              SimpleCMS
            </span>
            <p className="font-ui text-caption text-ink-light mt-0.5 hidden sm:block">
              Editor Dashboard
            </p>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Button
              variant="secondary"
              size="sm"
              onClick={async () => {
                try {
                  await logoutUser()
                  router.push("/login")
                } catch {
                  router.push("/login")
                }
              }}
            >
              Logout
            </Button>
          </div>
        </div>
      </header>
    </>
  )
}
