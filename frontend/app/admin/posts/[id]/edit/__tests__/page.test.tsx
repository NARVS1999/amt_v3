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
      expect(screen.getByText("Edit Dispatch")).toBeInTheDocument()
    })

    const titleInput = screen.getByLabelText("Headline") as HTMLInputElement
    expect(titleInput.value).toBe("Existing Post")
  })

  it("renders Save Changes and Cancel buttons", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockPost) })
    vi.stubGlobal("fetch", fetchMock)

    render(<EditPostPage />)

    await waitFor(() => {
      expect(screen.getByText("Edit Dispatch")).toBeInTheDocument()
    })

    expect(screen.getByText("Save Changes")).toBeInTheDocument()
    expect(screen.getByText("Cancel")).toBeInTheDocument()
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
      expect(screen.getByText("Edit Dispatch")).toBeInTheDocument()
    })

    await user.clear(screen.getByLabelText("Headline"))
    await user.type(screen.getByLabelText("Headline"), "Updated Post")
    await user.click(screen.getByText("Save Changes"))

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
      expect(screen.getByText("Edit Dispatch")).toBeInTheDocument()
    })

    await user.clear(screen.getByLabelText("Headline"))
    await user.click(screen.getByText("Save Changes"))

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
      expect(screen.getByText("Current image")).toBeInTheDocument()
    })

    expect(screen.getByText("Replace image")).toBeInTheDocument()
  })
})
