import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Badge } from "@/components/ui/badge"

describe("Badge", () => {
  it("renders children", () => {
    render(<Badge>Published</Badge>)
    expect(screen.getByText("Published")).toBeInTheDocument()
  })

  it("renders with published variant by default", () => {
    render(<Badge>Test</Badge>)
    const badge = screen.getByText("Test")
    expect(badge).toBeInTheDocument()
  })

  it("renders with draft variant", () => {
    render(<Badge variant="draft">Draft</Badge>)
    expect(screen.getByText("Draft")).toBeInTheDocument()
  })

  it("applies custom className", () => {
    render(<Badge className="custom-badge">Test</Badge>)
    expect(screen.getByText("Test").className).toContain("custom-badge")
  })
})
