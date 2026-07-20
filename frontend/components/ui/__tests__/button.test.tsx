import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Button } from "@/components/ui/button"

describe("Button", () => {
  it("renders with default variant", () => {
    render(<Button>Click me</Button>)
    const button = screen.getByRole("button", { name: /click me/i })
    expect(button).toBeInTheDocument()
  })

  it("renders as a button element", () => {
    render(<Button>Test</Button>)
    const button = screen.getByRole("button")
    expect(button.tagName).toBe("BUTTON")
  })

  it("applies custom className", () => {
    render(<Button className="custom-class">Test</Button>)
    const button = screen.getByRole("button")
    expect(button.className).toContain("custom-class")
  })

  it("passes additional props to the button element", () => {
    render(<Button disabled>Test</Button>)
    const button = screen.getByRole("button")
    expect(button).toBeDisabled()
  })
})
