import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import { RichTextEditor } from "@/components/rich-text-editor"

const mockEditor = {
  getHTML: () => "<p>Test content</p>",
  chain: () => ({
    focus: () => ({
      toggleBold: () => ({ run: vi.fn() }),
      toggleItalic: () => ({ run: vi.fn() }),
      toggleHeading: () => ({ run: vi.fn() }),
      toggleBulletList: () => ({ run: vi.fn() }),
      extendMarkRange: () => ({
        setLink: () => ({ run: vi.fn() }),
      }),
    }),
    extendMarkRange: () => ({
      setLink: () => ({ run: vi.fn() }),
    }),
  }),
  commands: {
    setContent: vi.fn(),
  },
  isActive: () => false,
}

vi.mock("@tiptap/react", () => ({
  useEditor: vi.fn(() => mockEditor),
  EditorContent: () => (
    <div data-testid="editor-content">Editor Content</div>
  ),
}))

describe("RichTextEditor", () => {
  it("renders the editor content area", () => {
    render(<RichTextEditor content="" onChange={() => {}} />)
    expect(screen.getByTestId("editor-content")).toBeInTheDocument()
  })

  it("renders Bold toolbar button", () => {
    render(<RichTextEditor content="" onChange={() => {}} />)
    const boldBtn = screen.getByLabelText("Bold")
    expect(boldBtn).toBeInTheDocument()
  })

  it("renders Italic toolbar button", () => {
    render(<RichTextEditor content="" onChange={() => {}} />)
    expect(screen.getByLabelText("Italic")).toBeInTheDocument()
  })

  it("renders H1 and H2 toolbar buttons", () => {
    render(<RichTextEditor content="" onChange={() => {}} />)
    expect(screen.getByLabelText("Heading 1")).toBeInTheDocument()
    expect(screen.getByLabelText("Heading 2")).toBeInTheDocument()
  })

  it("renders List and Link toolbar buttons", () => {
    render(<RichTextEditor content="" onChange={() => {}} />)
    expect(screen.getByLabelText("List")).toBeInTheDocument()
    expect(screen.getByLabelText("Link")).toBeInTheDocument()
  })

  it("renders without error when no error prop", () => {
    const { container } = render(<RichTextEditor content="" onChange={() => {}} />)
    const borderDiv = container.firstElementChild
    expect(borderDiv?.className).not.toContain("border-vermillion")
  })

  it("renders with error styling when error prop is set", () => {
    const { container } = render(<RichTextEditor content="" onChange={() => {}} error="Body is required" />)
    const borderDiv = container.firstElementChild
    expect(borderDiv?.className).toContain("border-vermillion")
  })

  it("renders toolbar buttons with correct aria-labels", () => {
    render(<RichTextEditor content="" onChange={() => {}} />)
    const buttons = screen.getAllByRole("button")
    const labels = buttons.map((b) => b.getAttribute("aria-label")).filter(Boolean)
    expect(labels).toContain("Bold")
    expect(labels).toContain("Italic")
    expect(labels).toContain("Heading 1")
    expect(labels).toContain("Heading 2")
    expect(labels).toContain("List")
    expect(labels).toContain("Link")
  })
})
