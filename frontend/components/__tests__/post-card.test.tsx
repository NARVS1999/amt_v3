import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { PostCard } from "@/components/post-card"

const mockPost = {
  id: 1,
  title: "Test Post Title",
  slug: "test-post-title",
  body: "This is a test post body that should appear as an excerpt in the card component. It needs to be long enough to test the 150 character truncation limit properly with some extra text beyond that.",
  featured_image: null,
  status: "published" as const,
  created_at: "2026-07-20T00:00:00.000000Z",
  updated_at: "2026-07-20T00:00:00.000000Z",
}

const expectedExcerpt =
  "This is a test post body that should appear as an excerpt in the card component. It needs to be long enough to test the 150 character truncation limit..."

describe("PostCard", () => {
  it("renders the post title", () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText("Test Post Title")).toBeInTheDocument()
  })

  it("renders the formatted date", () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText(/Jul 20, 2026/)).toBeInTheDocument()
  })

  it("renders the excerpt truncated to 150 characters with ellipsis", () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText(expectedExcerpt)).toBeInTheDocument()
  })

  it("renders full body when shorter than 150 characters", () => {
    const shortPost = {
      ...mockPost,
      body: "Short body content",
    }
    render(<PostCard post={shortPost} />)
    expect(screen.getByText("Short body content")).toBeInTheDocument()
  })

  it("links to the correct post slug URL", () => {
    render(<PostCard post={mockPost} />)
    const link = screen.getByRole("link")
    expect(link).toHaveAttribute("href", "/posts/test-post-title")
  })

  it("wraps the entire card in a link", () => {
    render(<PostCard post={mockPost} />)
    const link = screen.getByRole("link")
    expect(link).toBeInTheDocument()
  })

  it("renders a placeholder image area when no featured_image", () => {
    render(<PostCard post={mockPost} />)
    expect(screen.getByText("Image")).toBeInTheDocument()
  })

  it("renders Featured Image text when featured_image is set", () => {
    const postWithImage = {
      ...mockPost,
      featured_image: "images/hero.jpg",
    }
    render(<PostCard post={postWithImage} />)
    expect(screen.getByText("Featured Image")).toBeInTheDocument()
  })
})
