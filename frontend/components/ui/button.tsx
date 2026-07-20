import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-label-caps transition-[colors,background,border-color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 rounded-sm",
  {
    variants: {
      variant: {
        primary:
          "bg-ink text-paper border border-ink hover:bg-vermillion hover:border-vermillion hover:text-white",
        vermillion:
          "bg-vermillion text-white border border-vermillion hover:bg-vermillion-dark hover:border-vermillion-dark",
        secondary:
          "bg-transparent text-ink border border-rule-light hover:bg-paper-dark hover:border-ink",
      },
      size: {
        default: "h-10 px-6 py-2",
        sm: "h-9 px-3 py-1.5",
        lg: "h-11 px-8 py-2.5",
        icon: "h-6 w-6",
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
