import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
  TableCaption,
} from "@/components/ui/table"

describe("Table", () => {
  it("renders children", () => {
    render(<Table><tbody><tr><td>content</td></tr></tbody></Table>)
    expect(screen.getByText("content")).toBeInTheDocument()
  })

  it("wraps table in overflow-auto div", () => {
    const { container } = render(<Table />)
    const wrapper = container.firstElementChild
    expect(wrapper?.className).toContain("overflow-auto")
  })
})

describe("TableHeader", () => {
  it("renders children in thead", () => {
    render(<table><TableHeader><tr><th>Header</th></tr></TableHeader></table>)
    expect(screen.getByText("Header")).toBeInTheDocument()
  })
})

describe("TableBody", () => {
  it("renders children in tbody", () => {
    render(<table><TableBody><tr><td>Body</td></tr></TableBody></table>)
    expect(screen.getByText("Body")).toBeInTheDocument()
  })
})

describe("TableFooter", () => {
  it("renders children in tfoot", () => {
    render(<table><TableFooter><tr><td>Footer</td></tr></TableFooter></table>)
    expect(screen.getByText("Footer")).toBeInTheDocument()
  })
})

describe("TableHead", () => {
  it("renders text in th", () => {
    render(<table><thead><tr><TableHead>Title</TableHead></tr></thead></table>)
    const th = screen.getByText("Title")
    expect(th.tagName).toBe("TH")
  })
})

describe("TableRow", () => {
  it("renders children in tr", () => {
    render(<table><tbody><TableRow><td>Row data</td></TableRow></tbody></table>)
    expect(screen.getByText("Row data")).toBeInTheDocument()
  })
})

describe("TableCell", () => {
  it("renders content in td", () => {
    render(<table><tbody><tr><TableCell>Cell</TableCell></tr></tbody></table>)
    const td = screen.getByText("Cell")
    expect(td.tagName).toBe("TD")
  })
})

describe("TableCaption", () => {
  it("renders caption text", () => {
    render(<table><TableCaption>List of posts</TableCaption></table>)
    expect(screen.getByText("List of posts")).toBeInTheDocument()
  })
})

describe("Table integration", () => {
  it("renders a complete table with header, body, and caption", () => {
    render(
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Title</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Post 1</TableCell>
            <TableCell>Published</TableCell>
          </TableRow>
        </TableBody>
        <TableCaption>2 posts</TableCaption>
      </Table>
    )

    expect(screen.getByText("Title")).toBeInTheDocument()
    expect(screen.getByText("Post 1")).toBeInTheDocument()
    expect(screen.getByText("2 posts")).toBeInTheDocument()
  })
})
