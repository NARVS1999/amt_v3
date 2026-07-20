import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination"

describe("Pagination", () => {
  it("renders a nav with aria-label", () => {
    render(<Pagination />)
    const nav = screen.getByRole("navigation")
    expect(nav).toHaveAttribute("aria-label", "pagination")
  })
})

describe("PaginationContent", () => {
  it("renders children in a ul", () => {
    render(
      <Pagination>
        <PaginationContent>
          <li>item</li>
        </PaginationContent>
      </Pagination>
    )
    expect(screen.getByText("item")).toBeInTheDocument()
  })
})

describe("PaginationItem", () => {
  it("renders as an li element", () => {
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>item</PaginationItem>
        </PaginationContent>
      </Pagination>
    )
    const item = screen.getByText("item")
    expect(item.tagName).toBe("LI")
  })
})

describe("PaginationLink", () => {
  it("renders as an anchor with href", () => {
    render(<PaginationLink href="/page/2">2</PaginationLink>)
    const link = screen.getByText("2")
    expect(link.tagName).toBe("A")
    expect(link).toHaveAttribute("href", "/page/2")
  })

  it("renders with active state", () => {
    render(<PaginationLink href="#" isActive>1</PaginationLink>)
    const link = screen.getByText("1")
    expect(link).toHaveAttribute("aria-current", "page")
  })

  it("renders with disabled state", () => {
    render(<PaginationLink href="#" disabled>1</PaginationLink>)
    const link = screen.getByText("1")
    expect(link).toHaveAttribute("aria-disabled", "true")
    expect(link).toHaveAttribute("tabIndex", "-1")
  })
})

describe("PaginationPrevious", () => {
  it("renders with arrow and PREV text and aria-label", () => {
    render(<PaginationPrevious href="/page/1" />)
    const prev = screen.getByText((content) => content.includes("PREV"))
    expect(prev).toBeInTheDocument()
    expect(prev).toHaveAttribute("aria-label", "Go to previous page")
  })
})

describe("PaginationNext", () => {
  it("renders with NEXT text and arrow and aria-label", () => {
    render(<PaginationNext href="/page/3" />)
    const next = screen.getByText((content) => content.includes("NEXT"))
    expect(next).toBeInTheDocument()
    expect(next).toHaveAttribute("aria-label", "Go to next page")
  })
})

describe("PaginationEllipsis", () => {
  it("renders ellipsis with aria-hidden", () => {
    render(<PaginationEllipsis />)
    const ellipsis = screen.getByText("…")
    expect(ellipsis).toBeInTheDocument()
    expect(ellipsis).toHaveAttribute("aria-hidden", "true")
  })
})

describe("Pagination integration", () => {
  it("renders a complete pagination bar", () => {
    render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="/page/1" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>1</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="/page/2">2</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="/page/10">10</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="/page/2" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    )

    const link1 = screen.getByText("1")
    expect(link1).toHaveAttribute("aria-current", "page")
    expect(screen.getByText("…")).toBeInTheDocument()
  })
})
