import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"
import PostPage from "../page"
import { NotFoundError } from "@/lib/api"

vi.mock("@/lib/api", async () => {
  const actual = await vi.importActual<typeof import("@/lib/api")>("@/lib/api")
  return {
    ...actual,
    fetchPost: vi.fn(),
  }
})

import { fetchPost } from "@/lib/api"

const mockPost = {
  id: 1,
  title: "The Art of Building Simple Things",
  slug: "the-art-of-building-simple-things",
  body: "<p>First paragraph of the post with enough text to demonstrate the vermillion drop cap styling on the first letter of the first paragraph in the post detail page.</p><p>Second paragraph with additional content that continues the article body text for the reader to enjoy.</p>",
  featured_image: null,
  status: "published" as const,
  created_at: "2026-07-20T00:00:00.000000Z",
  updated_at: "2026-07-20T00:00:00.000000Z",
}

describe("PostPage", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("renders the post title", async () => {
    vi.mocked(fetchPost).mockResolvedValue(mockPost)
    const params = Promise.resolve({ slug: "the-art-of-building-simple-things" })
    const element = await PostPage({ params })
    render(element)
    expect(screen.getByText("The Art of Building Simple Things")).toBeInTheDocument()
  })

  it("renders the formatted publication date", async () => {
    vi.mocked(fetchPost).mockResolvedValue(mockPost)
    const params = Promise.resolve({ slug: "the-art-of-building-simple-things" })
    const element = await PostPage({ params })
    render(element)
    expect(screen.getByText(/Monday, July 20, 2026/)).toBeInTheDocument()
  })

  it("renders the HTML body content", async () => {
    vi.mocked(fetchPost).mockResolvedValue(mockPost)
    const params = Promise.resolve({ slug: "the-art-of-building-simple-things" })
    const element = await PostPage({ params })
    render(element)
    expect(
      screen.getByText(
        "First paragraph of the post with enough text to demonstrate the vermillion drop cap styling on the first letter of the first paragraph in the post detail page."
      )
    ).toBeInTheDocument()
  })

  it("renders a breadcrumb link back to the landing page", async () => {
    vi.mocked(fetchPost).mockResolvedValue(mockPost)
    const params = Promise.resolve({ slug: "the-art-of-building-simple-things" })
    const element = await PostPage({ params })
    render(element)
    const link = screen.getByRole("link", { name: /back to dispatches/i })
    expect(link).toBeInTheDocument()
    expect(link).toHaveAttribute("href", "/")
  })

  it("calls fetchPost with the correct slug", async () => {
    vi.mocked(fetchPost).mockResolvedValue(mockPost)
    const params = Promise.resolve({ slug: "the-art-of-building-simple-things" })
    await PostPage({ params })
    expect(fetchPost).toHaveBeenCalledWith("the-art-of-building-simple-things")
  })

  it("renders post body inside a div with post-body class", async () => {
    vi.mocked(fetchPost).mockResolvedValue(mockPost)
    const params = Promise.resolve({ slug: "test" })
    const element = await PostPage({ params })
    const { container } = render(element)
    const postBody = container.querySelector(".post-body")
    expect(postBody).toBeInTheDocument()
    expect(postBody?.innerHTML).toContain("<p>")
  })

  it("applies the post-body class for drop cap styling", async () => {
    vi.mocked(fetchPost).mockResolvedValue(mockPost)
    const params = Promise.resolve({ slug: "test" })
    const element = await PostPage({ params })
    const { container } = render(element)
    expect(container.querySelector(".post-body")).toBeTruthy()
  })
})
