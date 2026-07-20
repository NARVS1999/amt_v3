import { describe, it, expect, vi, beforeEach } from "vitest"
import { fetchPosts, fetchPost, NotFoundError } from "@/lib/api"

const mockResponse = {
  data: [
    {
      id: 1,
      title: "Test Post",
      slug: "test-post",
      body: "This is a test post body content that is long enough to test excerpt truncation at 150 characters for the post card component.",
      featured_image: null,
      status: "published",
      created_at: "2026-07-20T00:00:00.000000Z",
      updated_at: "2026-07-20T00:00:00.000000Z",
    },
    {
      id: 2,
      title: "Second Post",
      slug: "second-post",
      body: "Short body",
      featured_image: "images/test.jpg",
      status: "published",
      created_at: "2026-07-19T00:00:00.000000Z",
      updated_at: "2026-07-19T00:00:00.000000Z",
    },
  ],
  meta: {
    current_page: 1,
    from: 1,
    last_page: 3,
    path: "http://localhost:8000/api/posts",
    per_page: 10,
    to: 2,
    total: 22,
  },
}

describe("fetchPosts", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("calls the API with the correct URL for page 1", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    })
    vi.stubGlobal("fetch", fetchMock)

    const result = await fetchPosts(1)

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/api/posts?page=1"),
      expect.objectContaining({ next: { revalidate: 60 } })
    )
    expect(result.data).toHaveLength(2)
    expect(result.meta.current_page).toBe(1)
    expect(result.meta.last_page).toBe(3)
  })

  it("calls the API with the correct URL for page 3", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ ...mockResponse, meta: { ...mockResponse.meta, current_page: 3 } }),
    })
    vi.stubGlobal("fetch", fetchMock)

    await fetchPosts(3)

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/api/posts?page=3"),
      expect.objectContaining({ next: { revalidate: 60 } })
    )
  })

  it("defaults to page 1 when no page is specified", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    })
    vi.stubGlobal("fetch", fetchMock)

    await fetchPosts()

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("page=1"),
      expect.any(Object)
    )
  })

  it("throws an error when the response is not ok", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      statusText: "Internal Server Error",
    })
    vi.stubGlobal("fetch", fetchMock)

    await expect(fetchPosts(1)).rejects.toThrow(
      "Failed to fetch posts: Internal Server Error"
    )
  })

  it("reads NEXT_PUBLIC_API_URL at call time", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_URL", "https://example.com/api/v2")
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    })
    vi.stubGlobal("fetch", fetchMock)

    const { fetchPosts: lazyFetchPosts } = await vi.importActual<typeof import("@/lib/api")>("@/lib/api")
    await lazyFetchPosts(1)

    expect(fetchMock).toHaveBeenCalledWith(
      "https://example.com/api/v2/posts?page=1",
      expect.any(Object)
    )
  })
})

const mockSinglePost = {
  data: {
    id: 1,
    title: "Test Post Detail",
    slug: "test-post-detail",
    body: "<p>First paragraph of the post with enough text to show the drop cap styling in action on the post detail page.</p><p>Second paragraph continues the content here.</p>",
    featured_image: "posts/test-image.jpg",
    status: "published",
    created_at: "2026-07-20T00:00:00.000000Z",
    updated_at: "2026-07-20T00:00:00.000000Z",
  },
}

describe("fetchPost", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("calls the API with the correct slug URL", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockSinglePost),
    })
    vi.stubGlobal("fetch", fetchMock)

    const result = await fetchPost("test-post-detail")

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/api/posts/test-post-detail"),
      expect.objectContaining({ next: { revalidate: 60 } })
    )
    expect(result.title).toBe("Test Post Detail")
    expect(result.slug).toBe("test-post-detail")
  })

  it("throws NotFoundError on 404 response", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      statusText: "Not Found",
    })
    vi.stubGlobal("fetch", fetchMock)

    await expect(fetchPost("non-existent-slug")).rejects.toThrow(NotFoundError)
    await expect(fetchPost("non-existent-slug")).rejects.toThrow(
      "Post not found: non-existent-slug"
    )
  })

  it("throws generic error on non-404 failure", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      statusText: "Internal Server Error",
    })
    vi.stubGlobal("fetch", fetchMock)

    await expect(fetchPost("broken-slug")).rejects.toThrow(
      "Failed to fetch post: Internal Server Error"
    )
  })

  it("returns post data with featured_image", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockSinglePost),
    })
    vi.stubGlobal("fetch", fetchMock)

    const result = await fetchPost("test-post-detail")

    expect(result.featured_image).toBe("posts/test-image.jpg")
    expect(result.body).toContain("<p>")
  })

  it("reads NEXT_PUBLIC_API_URL at call time for fetchPost", async () => {
    vi.stubEnv("NEXT_PUBLIC_API_URL", "https://example.com/api/v2")
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockSinglePost),
    })
    vi.stubGlobal("fetch", fetchMock)

    const { fetchPost: lazyFetchPost } = await vi.importActual<typeof import("@/lib/api")>("@/lib/api")
    await lazyFetchPost("test-slug")

    expect(fetchMock).toHaveBeenCalledWith(
      "https://example.com/api/v2/posts/test-slug",
      expect.any(Object)
    )
  })
})
