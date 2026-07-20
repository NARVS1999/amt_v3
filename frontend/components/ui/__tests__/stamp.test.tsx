import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { Stamp, HankoSeal } from "@/components/ui/stamp"

describe("Stamp", () => {
  it("renders children", () => {
    render(<Stamp>WARNING</Stamp>)
    expect(screen.getByText("WARNING")).toBeInTheDocument()
  })

  it("applies custom className", () => {
    render(<Stamp className="custom-class">Test</Stamp>)
    const stamp = screen.getByText("Test")
    expect(stamp.className).toContain("custom-class")
  })

  it("forwards additional props", () => {
    render(<Stamp data-testid="stamp-el">Test</Stamp>)
    expect(screen.getByTestId("stamp-el")).toBeInTheDocument()
  })
})

describe("HankoSeal", () => {
  it("renders the seal character", () => {
    render(<HankoSeal />)
    expect(screen.getByText("印")).toBeInTheDocument()
  })

  it("renders with md size by default", () => {
    render(<HankoSeal />)
    const seal = screen.getByText("印").parentElement
    expect(seal?.className).toContain("h-16")
    expect(seal?.className).toContain("w-16")
  })

  it("renders with sm size", () => {
    render(<HankoSeal size="sm" />)
    const seal = screen.getByText("印").parentElement
    expect(seal?.className).toContain("h-10")
    expect(seal?.className).toContain("w-10")
  })

  it("applies custom className", () => {
    render(<HankoSeal className="custom-hanko" />)
    const seal = screen.getByText("印").parentElement
    expect(seal?.className).toContain("custom-hanko")
  })

  it("forwards additional props", () => {
    render(<HankoSeal data-testid="hanko-el" />)
    expect(screen.getByTestId("hanko-el")).toBeInTheDocument()
  })
})
