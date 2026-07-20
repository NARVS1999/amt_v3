import { ThemeToggle } from "@/components/theme-toggle"
import AuthCheck from "./_auth-check"
import Link from "next/link"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <div className="h-1 bg-vermillion" />
      <header className="border-b-2 border-rule bg-paper">
        <div className="border-b border-rule-light">
          <div className="mx-auto flex max-w-md items-center justify-end px-4 py-1.5">
            <ThemeToggle />
          </div>
        </div>
        <div className="mx-auto max-w-md px-4 py-3 text-center">
          <Link
            href="/"
            className="font-heading text-2xl font-black tracking-tight text-ink no-underline"
          >
            Simple<span className="text-vermillion">CMS</span>
          </Link>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center px-4 py-12">
        <AuthCheck>{children}</AuthCheck>
      </main>
      <footer className="border-t border-rule-light">
        <div className="mx-auto max-w-md px-4 py-3 text-center">
          <p className="text-caption text-ink-light">
            &copy; {new Date().getFullYear()} SIMPLECMS &middot; ALL RIGHTS RESERVED
          </p>
        </div>
      </footer>
      <div className="h-1 bg-vermillion" />
    </>
  )
}
