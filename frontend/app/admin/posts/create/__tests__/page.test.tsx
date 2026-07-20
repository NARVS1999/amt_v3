import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import CreatePostPage from "@/app/admin/posts/create/page"

const mockPush = vi.fn()

vi.mock("next/navigation", () => ({
  useRouter: vi.fn(() => ({ push: mockPush })),
  usePathname: vi.fn(() => "/admin/posts/create"),
}))

vi.mock("@tiptap/react", () => ({
  useEditor: vi.fn(() => ({
    getHTML: () => "<p>Test body</p>",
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
  })),
  EditorContent: () => (
    <div data-testid="editor-content">Editor Content</div>
  ),
}))

describe("CreatePostPage", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("renders the form with all fields", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})))
    render(<CreatePostPage />)

    expect(screen.getByText("Create New Post")).toBeInTheDocument()
    expect(screen.getByLabelText("Post Title *")).toBeInTheDocument()
    expect(screen.getByTestId("editor-content")).toBeInTheDocument()
    const featuredImageLabels = screen.getAllByText(/Featured Image/)
    expect(featuredImageLabels.length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText("Save as Draft")).toBeInTheDocument()
    expect(screen.getByText("Save & Publish")).toBeInTheDocument()
  })

  it("calls createPost on Save as Draft click", async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(undefined) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({ data: { id: 1 } }) })
    vi.stubGlobal("fetch", fetchMock)

    render(<CreatePostPage />)

    await user.type(screen.getByLabelText("Post Title *"), "Test Title")
    await user.click(screen.getByText("Save as Draft"))

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/admin/posts")
    })
  })

  it("displays validation errors from API", async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(undefined) })
      .mockResolvedValueOnce({
        ok: false,
        json: () => Promise.resolve({
          message: "Validation failed.",
          errors: { title: ["The title field is required."] },
        }),
      })
    vi.stubGlobal("fetch", fetchMock)

    render(<CreatePostPage />)

    await user.click(screen.getByText("Save & Publish"))

    await waitFor(() => {
      expect(screen.getByText("The title field is required.")).toBeInTheDocument()
    })
  })
})
