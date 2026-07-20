import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import PostNotFound from "../not-found"

describe("PostNotFound", () => {
  it("renders the 404 heading", () => {
    render(<PostNotFound />)
    expect(screen.getByText("Dispatch Not Found")).toBeInTheDocument()
  })

  it("renders the unpublished message", () => {
    render(<PostNotFound />)
    expect(
      screen.getByText("This dispatch has not been published.")
    ).toBeInTheDocument()
  })

  it("renders a link back to the landing page", () => {
    render(<PostNotFound />)
    const link = screen.getByRole("link", { name: /back to dispatches/i })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute("href", "/")
  })
})
