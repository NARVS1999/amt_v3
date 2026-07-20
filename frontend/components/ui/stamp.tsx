import * as React from "react"
import { cn } from "@/lib/utils"

interface StampProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
}

const Stamp = React.forwardRef<HTMLDivElement, StampProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-block border-2 border-vermillion text-vermillion text-label-caps -rotate-3 px-2 py-0.5",
          className
        )}
        {...props}
      >
        {children}
      </div>
    )
  }
)
Stamp.displayName = "Stamp"

interface HankoSealProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md"
}

const HankoSeal = React.forwardRef<HTMLDivElement, HankoSealProps>(
  ({ className, size = "md", ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center border-2 border-vermillion text-vermillion text-label-caps rounded-full",
          size === "md" && "h-16 w-16",
          size === "sm" && "h-10 w-10",
          className
        )}
        {...props}
      >
        <span className="-rotate-3 leading-tight text-center">
          印
        </span>
      </div>
    )
  }
)
HankoSeal.displayName = "HankoSeal"

export { Stamp, HankoSeal }
export type { StampProps, HankoSealProps }
