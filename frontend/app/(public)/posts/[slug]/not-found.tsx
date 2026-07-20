import Link from "next/link"

export default function PostNotFound() {
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-8 py-24 text-center">
      <h2 className="text-display-md text-ink mb-4">
        Dispatch Not Found
      </h2>
      <p className="text-body-lg text-ink-light mb-8">
        This dispatch has not been published.
      </p>
      <Link
        href="/"
        className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-label-caps transition-[colors,background,border-color] duration-200 rounded-sm bg-ink text-paper border border-ink hover:bg-vermillion hover:border-vermillion hover:text-white h-10 px-6 py-2 no-underline"
      >
        &larr; Back to Dispatches
      </Link>
    </div>
  )
}
