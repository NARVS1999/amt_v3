import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export function Header() {
  return (
    <>
      <div className="h-px bg-vermillion" />
      <header className="border-b-2 border-rule bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
          <div>
            <Link
              href="/"
              className="font-heading text-display-md font-black tracking-tight text-ink no-underline hover:text-vermillion"
            >
              SimpleCMS
            </Link>
            <p className="font-ui text-caption text-ink-light mt-0.5 hidden sm:block">
              The Daily Dispatch
            </p>
          </div>
          <div className="flex items-center gap-4">
            <p className="font-ui text-caption text-ink-light hidden md:block">
              Vol. 26 &nbsp;&#8226;&nbsp; No. 201
            </p>
            <Link
              href="/login"
              className="font-ui text-label-caps text-ink-light hover:text-ink no-underline transition-colors"
            >
              Login
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>
    </>
  )
}
