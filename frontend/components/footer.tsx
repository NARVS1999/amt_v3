export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-rule bg-paper-dark">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 sm:px-8">
        <p className="font-heading text-display-sm font-black tracking-tight text-ink">
          SimpleCMS
        </p>
        <p className="font-ui text-caption text-ink-light">
          &copy; {new Date().getFullYear()} The Press Room. All rights reserved.
        </p>
      </div>
      <div className="h-0.5 bg-vermillion" />
    </footer>
  )
}
