import Link from "next/link"
import { ThemeToggle } from "@/components/theme-toggle"

export function Header() {
  return (
    <>
      <div className="h-0.5 bg-vermillion" />
      <header className="border-b-2 border-rule bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-8">
          <Link
            href="/"
            className="font-heading text-display-md font-black tracking-tight text-ink no-underline hover:text-vermillion"
          >
            SimpleCMS
          </Link>
          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="font-ui text-label-caps text-ink-light hover:text-ink no-underline transition-colors"
            >
              Dispatches
            </Link>
            <ThemeToggle />
          </nav>
        </div>
      </header>
    </>
  )
}
