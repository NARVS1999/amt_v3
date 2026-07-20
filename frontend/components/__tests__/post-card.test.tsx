import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { PostCard } from "@/components/post-card"

const mockPost = {
  id: 1,
  title: "Test Post Title",
  slug: "test-post-title",
  body: "This is a test body content that is long enough to test the excerpt truncation at 150 characters for the post card component display.",
  featured_image: null,
  status: "published" as const,
  created_at: "2026-07-20T00:00:00.000000Z",
  updated_at: "2026-07-20T00:00:00.000000Z",
}

const mockPostWithImage = {
  ...mockPost,
  featured_image: "posts/test-image.jpg",
}

describe("PostCard", () => {
  it("renders the post title", () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText("Test Post Title")).toBeInTheDocument()
  })

  it("renders the post excerpt", () => {
    render(<PostCard post={mockPost} />)
    const excerpt = screen.getByText(/This is a test body/)
    expect(excerpt).toBeInTheDocument()
  })

  it("renders the formatted date", () => {
    render(<PostCard post={mockPost} />)
    const dates = screen.getAllByText("Jul 20, 2026")
    expect(dates.length).toBeGreaterThanOrEqual(1)
  })

  it("renders a link to the post detail page", () => {
    render(<PostCard post={mockPost} />)
    const link = screen.getByRole("link")
    expect(link).toHaveAttribute("href", "/posts/test-post-title")
  })

  it("renders with a featured image when present", () => {
    render(<PostCard post={mockPostWithImage} />)
    const img = screen.getByRole("img")
    expect(img).toBeInTheDocument()
  })

  it("renders without a featured image when null", () => {
    render(<PostCard post={mockPost} />)
    const imgs = screen.queryAllByRole("img")
    const postImages = imgs.filter((img) => img.getAttribute("alt") !== "Theme toggle")
    expect(postImages.length).toBe(0)
  })

  it("renders Dispatch label", () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText("Dispatch")).toBeInTheDocument()
  })
})
