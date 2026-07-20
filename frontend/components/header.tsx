import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export function Header() {
  const today = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return (
    <>
      <div className="h-1 bg-vermillion" />
      <header className="border-b-2 border-rule bg-paper">
        <div className="border-b border-rule-light">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1.5 sm:px-8">
            <span className="text-caption text-ink-light tracking-wider">
              REIWA 8
            </span>
            <span className="text-caption text-ink-light tracking-wider hidden sm:block">
              SIMPLE CMS GAZETTE
            </span>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link
                href="/login"
                className="text-label-caps text-ink no-underline hover:text-vermillion transition-colors"
              >
                LOGIN &rarr;
              </Link>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-8 sm:py-6 text-center relative">
          <h1 className="font-heading text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-none">
            Simple<span className="text-vermillion">CMS</span>
          </h1>
          <div className="flex items-center justify-center gap-3 mt-2">
            <div className="h-px flex-1 max-w-16 bg-rule-light" />
            <span className="text-label-caps text-ink-light">The Daily Dispatch</span>
            <div className="h-px flex-1 max-w-16 bg-rule-light" />
          </div>
        </div>
        <div className="border-t border-rule-light bg-paper-dark">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-1.5 sm:px-8">
            <span className="text-caption text-ink-light">
              Vol. 26 &middot; No. 201
            </span>
            <span className="text-caption text-ink-light hidden sm:inline">
              &mdash; EST. 2026 &mdash;
            </span>
            <span className="text-caption text-ink-light">
              {today}
            </span>
          </div>
        </div>
      </header>
    </>
  )
}
