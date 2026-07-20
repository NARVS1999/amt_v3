import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import AdminPostsPage from "@/app/admin/posts/page"
import { AdminContext } from "@/lib/admin-context"
import type { User } from "@/lib/auth"

const mockPush = vi.fn()

vi.mock("next/navigation", () => ({
  useRouter: vi.fn(() => ({ push: mockPush })),
  usePathname: vi.fn(() => "/admin/posts"),
}))

const mockAdminUser: User = { id: 1, email: "admin@example.com", role: "admin", created_at: "2026-01-01" }
const mockViewerUser: User = { id: 2, email: "viewer@example.com", role: "viewer", created_at: "2026-01-01" }

const mockPosts = {
  data: [
    { id: 1, title: "First Post", slug: "first-post", body: "Body", featured_image: null, status: "published" as const, created_at: "2026-07-20T00:00:00Z", updated_at: "2026-07-20T00:00:00Z" },
    { id: 2, title: "Draft Post", slug: "draft-post", body: "Body", featured_image: null, status: "draft" as const, created_at: "2026-07-19T00:00:00Z", updated_at: "2026-07-19T00:00:00Z" },
  ],
  meta: { current_page: 1, last_page: 1, per_page: 20, total: 2, from: 1, to: 2, path: "/api/admin/posts" },
}

function renderWithUser(user: User | null = null) {
  return render(
    <AdminContext value={{ user }}>
      <AdminPostsPage />
    </AdminContext>
  )
}

describe("AdminPostsPage", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("shows loading state initially", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})))
    renderWithUser(mockAdminUser)
    expect(screen.getByText("Loading dispatches...")).toBeInTheDocument()
  })

  it("shows error when fetch fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, statusText: "Server Error" }))
    renderWithUser(mockAdminUser)
    await waitFor(() => {
      expect(screen.getByText("Failed to load posts.")).toBeInTheDocument()
    })
  })

  it("renders post table for admin user with action buttons", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(mockPosts) }))
    renderWithUser(mockAdminUser)

    await waitFor(() => {
      expect(screen.getByRole("table")).toBeInTheDocument()
    })

    expect(screen.getAllByText("First Post").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText("Draft Post").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText("Edit").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText("Publish").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText("Unpublish").length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText("Delete").length).toBeGreaterThanOrEqual(1)
  })

  it("renders read-only for viewer (no action buttons)", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(mockPosts) }))
    renderWithUser(mockViewerUser)

    await waitFor(() => {
      expect(screen.getAllByText("First Post").length).toBeGreaterThanOrEqual(1)
    })

    expect(screen.queryByText("Edit")).not.toBeInTheDocument()
    expect(screen.queryByText("Publish")).not.toBeInTheDocument()
    expect(screen.queryByText("Delete")).not.toBeInTheDocument()
  })

  it("shows stats cards with counts", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(mockPosts) }))
    renderWithUser(mockAdminUser)

    await waitFor(() => {
      expect(screen.getByText("Total")).toBeInTheDocument()
    })

    expect(screen.getByText("Drafts")).toBeInTheDocument()
    expect(screen.getByText("2")).toBeInTheDocument()
  })

  it("shows empty state when no posts exist", async () => {
    const emptyPosts = { data: [], meta: { current_page: 1, last_page: 1, per_page: 20, total: 0, from: null, to: null, path: "/api/admin/posts" } }
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(emptyPosts) }))
    renderWithUser(mockAdminUser)

    await waitFor(() => {
      expect(screen.getByText(/No dispatches yet/)).toBeInTheDocument()
    })

    expect(screen.getByText("New Post")).toBeInTheDocument()
  })

  it("opens delete modal when Delete button is clicked", async () => {
    const user = userEvent.setup()
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(mockPosts) }))
    renderWithUser(mockAdminUser)

    await waitFor(() => {
      expect(screen.getAllByText("Delete").length).toBeGreaterThanOrEqual(1)
    })

    await user.click(screen.getAllByText("Delete")[0])

    await waitFor(() => {
      expect(screen.getByText("WARNING")).toBeInTheDocument()
    })
    expect(screen.getByText("Delete Post")).toBeInTheDocument()
    expect(screen.getAllByText("First Post").length).toBeGreaterThanOrEqual(1)
    expect(screen.getByText("Cancel")).toBeInTheDocument()
    expect(screen.getAllByText("Delete").length).toBeGreaterThanOrEqual(1)
  })

  it("publishes draft post via optimistic update", async () => {
    const user = userEvent.setup()
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockPosts) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(undefined) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({ data: { id: 2, status: "published" } }) })
    vi.stubGlobal("fetch", fetchMock)
    renderWithUser(mockAdminUser)

    await waitFor(() => {
      expect(screen.getAllByText("Publish").length).toBeGreaterThanOrEqual(1)
    })

    const publishButtons = screen.getAllByText("Publish")
    await user.click(publishButtons[0])

    await waitFor(() => {
      expect(screen.getAllByText("Unpublish").length).toBeGreaterThanOrEqual(2)
    })
  })
})
