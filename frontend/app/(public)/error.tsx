"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Landing page error:", error)
  }, [error])

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8 py-24 text-center">
      <h2 className="text-display-md text-ink mb-4">
        Something went wrong
      </h2>
      <p className="text-body-lg text-ink-light mb-8">
        Unable to load dispatches. Please try again.
      </p>
      <Button
        variant="primary"
        onClick={() => reset()}
      >
        Try Again
      </Button>
    </div>
  )
}
