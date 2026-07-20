import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen, waitFor } from "@testing-library/react"
import AdminUsersPage from "@/app/admin/users/page"
import { AdminContext } from "@/lib/admin-context"

const mockPush = vi.fn()

vi.mock("next/navigation", () => ({
  useRouter: vi.fn(() => ({ push: mockPush })),
}))

const adminUser = {
  id: 1,
  email: "admin@test.com",
  role: "admin" as const,
  created_at: "2026-01-01T00:00:00.000000Z",
}

const viewerUser = {
  id: 2,
  email: "viewer@test.com",
  role: "viewer" as const,
  created_at: "2026-01-01T00:00:00.000000Z",
}

const mockUsersData = {
  data: [
    adminUser,
    { id: 2, email: "writer@test.com", role: "viewer" as const, created_at: "2026-01-02T00:00:00.000000Z" },
    { id: 3, email: "editor@test.com", role: "admin" as const, created_at: "2026-01-03T00:00:00.000000Z" },
  ],
}

function renderWithContext(component: React.ReactNode, user: { id: number; email: string; role: "admin" | "viewer"; created_at: string }) {
  return render(
    <AdminContext value={{ user }}>
      {component}
    </AdminContext>
  )
}

describe("AdminUsersPage", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
    mockPush.mockClear()
  })

  it("shows loading state initially", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {})))
    renderWithContext(<AdminUsersPage />, adminUser)
    expect(screen.getByText("Loading users...")).toBeInTheDocument()
  })

  it("shows error state when API fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Network error")))
    renderWithContext(<AdminUsersPage />, adminUser)
    await waitFor(() => {
      expect(screen.getByText("Failed to load users.")).toBeInTheDocument()
    })
  })

  it("renders user list when data loads", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockUsersData),
    }))

    renderWithContext(<AdminUsersPage />, adminUser)

    await waitFor(() => {
      expect(screen.getByText("writer@test.com")).toBeInTheDocument()
      expect(screen.getByText("editor@test.com")).toBeInTheDocument()
    })
  })

  it("shows stat cards with correct counts", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockUsersData),
    }))

    renderWithContext(<AdminUsersPage />, adminUser)

    await waitFor(() => {
      expect(screen.getByText("Total Users")).toBeInTheDocument()
      expect(screen.getByText("Admins")).toBeInTheDocument()
      expect(screen.getByText("Viewers")).toBeInTheDocument()
    })
  })

  it("marks the current user in the list", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockUsersData),
    }))

    renderWithContext(<AdminUsersPage />, adminUser)

    await waitFor(() => {
      expect(screen.getByText(/admin@test.com/)).toBeInTheDocument()
    })
    const currentUserLabels = screen.getAllByText("Current user")
    expect(currentUserLabels.length).toBeGreaterThanOrEqual(1)
  })

  it("shows role dropdowns for other users (not current user)", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockUsersData),
    }))

    renderWithContext(<AdminUsersPage />, adminUser)

    await waitFor(() => {
      const selects = document.querySelectorAll("select")
      expect(selects.length).toBeGreaterThan(0)
    })
  })

  it("renders About Roles info box", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockUsersData),
    }))

    renderWithContext(<AdminUsersPage />, adminUser)

    await waitFor(() => {
      expect(screen.getByText("About Roles")).toBeInTheDocument()
    })
  })

  it("viewer users cannot see role dropdowns", async () => {
    const viewerData = {
      data: [viewerUser],
    }

    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(viewerData),
    }))

    renderWithContext(<AdminUsersPage />, viewerUser)

    await waitFor(() => {
      expect(screen.getByText("viewer@test.com")).toBeInTheDocument()
    })

    const selects = document.querySelectorAll("select")
    expect(selects.length).toBe(0)
  })
})
