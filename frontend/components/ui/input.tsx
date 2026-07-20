import * as React from "react"
import { cn } from "@/lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-10 w-full bg-paper border border-rule-light px-3 py-2 font-serif text-body-md text-ink placeholder:text-ink-light/60 focus-visible:outline-none focus-visible:border-vermillion disabled:cursor-not-allowed disabled:opacity-50 rounded-sm",
          className
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Input.displayName = "Input"

export { Input }
