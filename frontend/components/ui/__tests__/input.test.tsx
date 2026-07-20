import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { Input } from "@/components/ui/input"

describe("Input", () => {
  it("renders", () => {
    render(<Input placeholder="Enter text" />)
    expect(screen.getByPlaceholderText("Enter text")).toBeInTheDocument()
  })

  it("accepts user input", async () => {
    const user = userEvent.setup()
    render(<Input placeholder="Name" />)
    const input = screen.getByPlaceholderText("Name")
    await user.type(input, "Hello")
    expect(input).toHaveValue("Hello")
  })

  it("renders with the correct type", () => {
    render(<Input type="email" placeholder="Email" />)
    const input = screen.getByPlaceholderText("Email")
    expect(input).toHaveAttribute("type", "email")
  })

  it("applies custom className", () => {
    render(<Input className="custom-input" placeholder="Test" />)
    expect(screen.getByPlaceholderText("Test").className).toContain("custom-input")
  })
})
