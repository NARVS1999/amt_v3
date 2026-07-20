import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import EditPostPage from "@/app/admin/posts/[id]/edit/page"

const mockPush = vi.fn()

vi.mock("next/navigation", () => ({
  useRouter: vi.fn(() => ({ push: mockPush })),
  useParams: vi.fn(() => ({ id: "1" })),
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

const mockPost = {
  data: {
    id: 1,
    title: "Existing Post",
    slug: "existing-post",
    body: "<p>Existing body content</p>",
    featured_image: "posts/existing.jpg",
    status: "published",
    created_at: "2026-07-20T00:00:00.000000Z",
    updated_at: "2026-07-20T00:00:00.000000Z",
  },
}

describe("EditPostPage", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("shows loading state initially", () => {
    render(<EditPostPage />)
    expect(screen.getByText("Loading dispatch...")).toBeInTheDocument()
  })

  it("shows not found when post doesn't exist", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      statusText: "Not Found",
    })
    vi.stubGlobal("fetch", fetchMock)

    render(<EditPostPage />)

    await waitFor(() => {
      expect(screen.getByText("Dispatch not found.")).toBeInTheDocument()
    })
  })

  it("pre-populates form with existing post data", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockPost) })
    vi.stubGlobal("fetch", fetchMock)

    render(<EditPostPage />)

    await waitFor(() => {
      expect(screen.getByText("Edit Post")).toBeInTheDocument()
    })

    const titleInput = screen.getByLabelText("Post Title *") as HTMLInputElement
    expect(titleInput.value).toBe("Existing Post")
  })

  it("renders action buttons including Update Draft and Delete Post", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockPost) })
    vi.stubGlobal("fetch", fetchMock)

    render(<EditPostPage />)

    await waitFor(() => {
      expect(screen.getByText("Edit Post")).toBeInTheDocument()
    })

    expect(screen.getByText("Update Draft")).toBeInTheDocument()
    expect(screen.getByText("Update & Keep Published")).toBeInTheDocument()
    expect(screen.getByText("Delete Post")).toBeInTheDocument()
  })

  it("calls updatePost on Save Changes click and redirects", async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockPost) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(undefined) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({ data: { id: 1 } }) })
    vi.stubGlobal("fetch", fetchMock)

    render(<EditPostPage />)

    await waitFor(() => {
      expect(screen.getByText("Edit Post")).toBeInTheDocument()
    })

    await user.clear(screen.getByLabelText("Post Title *"))
    await user.type(screen.getByLabelText("Post Title *"), "Updated Post")
    await user.click(screen.getByText("Update Draft"))

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/admin/posts")
    })
  })

  it("displays validation errors from API", async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockPost) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(undefined) })
      .mockResolvedValueOnce({
        ok: false,
        json: () => Promise.resolve({
          message: "Validation failed.",
          errors: { title: ["The title field is required."] },
        }),
      })
    vi.stubGlobal("fetch", fetchMock)

    render(<EditPostPage />)

    await waitFor(() => {
      expect(screen.getByText("Edit Post")).toBeInTheDocument()
    })

    await user.clear(screen.getByLabelText("Post Title *"))
    await user.click(screen.getByText("Update Draft"))

    await waitFor(() => {
      expect(screen.getByText("The title field is required.")).toBeInTheDocument()
    })
  })

  it("shows current featured image with Replace image option", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockPost) })
    vi.stubGlobal("fetch", fetchMock)

    render(<EditPostPage />)

    await waitFor(() => {
      expect(screen.getByText("existing.jpg")).toBeInTheDocument()
    })

    expect(screen.getByText("Remove")).toBeInTheDocument()
  })
})
