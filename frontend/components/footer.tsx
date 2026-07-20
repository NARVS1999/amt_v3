import { HankoSeal } from "@/components/ui/stamp"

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
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-10 sm:px-8">
          <HankoSeal />
          <p className="font-heading text-display-sm font-black tracking-tight text-ink">
            SimpleCMS
          </p>
          <p className="font-ui text-caption text-ink-light">
            &copy; {new Date().getFullYear()} The Press Room. All rights reserved.
          </p>
        </div>
      </div>
      <div className="relative h-px bg-vermillion" />
    </footer>
  )
}
