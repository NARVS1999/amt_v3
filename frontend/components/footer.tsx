import { HankoSeal } from "@/components/ui/stamp"
import Link from "next/link"

const seigaihaId = "seigaiha-pattern"

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden">
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.3] dark:opacity-[0.5]">
        <defs>
          <pattern
            id={seigaihaId}
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 20 Q10 5 20 20 Q30 35 40 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-ink-light"
            />
            <path
              d="M0 40 Q10 25 20 40 Q30 55 40 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-ink-light"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${seigaihaId})`} />
      </svg>
      <div className="relative border-t-2 border-rule bg-paper-dark">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-3 sm:px-8">
          <div className="text-center sm:text-left">
            <h3 className="font-heading text-xl font-black mb-2">
              Simple<span className="text-vermillion">CMS</span>
            </h3>
            <p className="text-caption text-ink-light leading-relaxed">
              A lightweight dispatch system for publishing content. Built with precision and care.
            </p>
          </div>
          <div className="text-center sm:text-left">
            <h4 className="text-label-caps text-ink-light mb-3">
              Sections
            </h4>
            <ul className="space-y-1.5 text-sm font-serif">
              <li>
                <Link href="/" className="text-ink-light hover:text-vermillion transition-colors">
                  Latest Dispatches
                </Link>
              </li>
              <li>
                <Link href="#" className="text-ink-light hover:text-vermillion transition-colors">
                  About the Press
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-ink-light hover:text-vermillion transition-colors">
                  Login to Editor
                </Link>
              </li>
            </ul>
          </div>
          <div className="flex flex-col items-center sm:items-end justify-center">
            <HankoSeal />
            <p className="text-caption text-ink-light mt-3">
              &copy; {new Date().getFullYear()} All Rights Reserved
            </p>
          </div>
        </div>
      </div>
      <div className="border-t border-rule-light bg-paper-dark">
        <div className="mx-auto max-w-6xl px-4 py-2 text-center">
          <p className="text-caption text-ink-light tracking-wider">
            BUILT WITH LARAVEL &middot; NEXT.JS &middot; MYSQL &middot; TAILWIND CSS
          </p>
        </div>
      </div>
      <div className="relative h-1 bg-vermillion" />
    </footer>
  )
}
