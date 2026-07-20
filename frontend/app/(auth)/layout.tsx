import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <div className="h-px bg-vermillion" />
      <header className="border-b-2 border-rule bg-paper">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-8">
          <Link
            href="/"
            className="font-heading text-display-md font-black tracking-tight text-ink no-underline hover:text-vermillion"
          >
            SimpleCMS
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        {children}
      </main>
    </>
  )
}
