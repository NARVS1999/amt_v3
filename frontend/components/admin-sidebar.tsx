"use client"

import { cn } from "@/lib/utils"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

const navItems = [
  { href: "/admin/posts", label: "Posts" },
  { href: "/admin/users", label: "Users" },
  { href: "/", label: "View Site" },
] as const

export function AdminSidebar() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setMobileOpen(!mobileOpen)}
        className="fixed top-3 left-3 z-50 flex size-8 items-center justify-center rounded-sm border border-rule-light bg-paper md:hidden cursor-pointer"
        aria-label={mobileOpen ? "Close menu" : "Open menu"}
      >
        {mobileOpen ? <X className="size-4 text-ink" /> : <Menu className="size-4 text-ink" />}
      </button>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink/50 md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-full w-48 border-r border-rule-light bg-paper pt-16 transition-transform duration-200 md:static md:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <nav className="flex flex-col">
          {navItems.map(({ href, label }, i) => {
            const isActive = pathname === href || (href !== "/" && pathname.startsWith(href))
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "font-ui text-label-caps px-5 py-3 no-underline transition-colors",
                  i < navItems.length - 1 && "border-b border-rule-light",
                  isActive
                    ? "bg-paper-dark text-vermillion"
                    : "text-ink-light hover:bg-paper-dark"
                )}
              >
                {label}
              </Link>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
