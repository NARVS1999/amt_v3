import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-label-caps transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-foreground text-background border border-foreground hover:bg-vermillion hover:border-vermillion hover:text-white",
        secondary:
          "bg-transparent text-ink border border-rule-light hover:bg-paper-dark hover:border-ink",
        danger:
          "bg-vermillion text-white border border-vermillion hover:bg-vermillion-dark hover:border-vermillion-dark",
        ghost:
          "bg-transparent text-ink hover:bg-paper-dark",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-9 px-3 py-1.5",
        lg: "h-11 px-8 py-2.5",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
export type { ButtonProps }
