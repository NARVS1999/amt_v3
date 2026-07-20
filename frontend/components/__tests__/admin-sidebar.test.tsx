import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { AdminSidebar } from "@/components/admin-sidebar"

const mockPush = vi.fn()

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/admin/posts"),
  useRouter: vi.fn(() => ({ push: mockPush })),
}))

describe("AdminSidebar", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders all navigation links", () => {
    render(<AdminSidebar />)

    expect(screen.getByText("Posts")).toBeInTheDocument()
    expect(screen.getByText("Users")).toBeInTheDocument()
    expect(screen.getByText("View Site")).toBeInTheDocument()
  })

  it("marks the active link with active styles", () => {
    render(<AdminSidebar />)

    const postsLink = screen.getByText("Posts")
    expect(postsLink.className).toContain("bg-paper-dark")
    expect(postsLink.className).toContain("text-vermillion")
  })

  it("renders the hamburger button on mobile", () => {
    render(<AdminSidebar />)

    const button = screen.getByLabelText("Open menu")
    expect(button).toBeInTheDocument()
  })

  it("toggles mobile menu on hamburger click", async () => {
    const user = userEvent.setup()
    render(<AdminSidebar />)

    const button = screen.getByLabelText("Open menu")
    await user.click(button)

    expect(screen.getByLabelText("Close menu")).toBeInTheDocument()
  })

  it("renders View Site link pointing to root", () => {
    render(<AdminSidebar />)

    const viewSite = screen.getByText("View Site")
    expect(viewSite).toHaveAttribute("href", "/")
  })
})
