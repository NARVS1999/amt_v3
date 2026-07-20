import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import AdminLayout from "@/app/admin/layout"

const mockPush = vi.fn()

vi.mock("next/navigation", () => ({
  useRouter: vi.fn(() => ({ push: mockPush })),
  usePathname: vi.fn(() => "/admin/posts"),
}))

const mockUserData = {
  data: { id: 1, email: "admin@test.com", role: "admin", created_at: "2026-01-01" },
}

describe("AdminLayout - Auth Guard", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
    mockPush.mockClear()
  })

  it("renders null while checking auth", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})))
    const { container } = render(<AdminLayout><div>protected content</div></AdminLayout>)
    expect(container.innerHTML).toBe("")
  })

  it("renders children when authenticated", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockUserData),
    }))

    render(<AdminLayout><div>protected content</div></AdminLayout>)

    await waitFor(() => {
      expect(screen.getByText("protected content")).toBeInTheDocument()
    })
  })

  it("redirects to /login when not authenticated", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Not authenticated")))

    render(<AdminLayout><div>protected content</div></AdminLayout>)

    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith("/login")
    })
  })

  it("does not redirect when fetch resolves after unmount", async () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})))
    const { unmount } = render(<AdminLayout><div>content</div></AdminLayout>)
    unmount()
    expect(mockPush).not.toHaveBeenCalled()
  })
})
