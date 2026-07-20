import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center px-2 py-0.5 text-label-caps transition-colors rounded-sm",
  {
    variants: {
      variant: {
        published:
          "bg-vermillion text-white",
        draft:
          "bg-paper-dark text-ink-light border border-rule-light",
        outline:
          "bg-transparent text-ink border border-rule",
      },
    },
    defaultVariants: {
      variant: "published",
    },
  }
)

interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant }), className)}
        {...props}
      />
    )
  }
)
Badge.displayName = "Badge"

export { Badge, badgeVariants }
export type { BadgeProps }
