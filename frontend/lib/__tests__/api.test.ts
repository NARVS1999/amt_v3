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
    vi.stubEnv("NEXT_PUBLIC_API_URL", "https://example.com")
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockResponse),
    })
    vi.stubGlobal("fetch", fetchMock)

    const { fetchPosts: lazyFetchPosts } = await vi.importActual<typeof import("@/lib/api")>("@/lib/api")
    await lazyFetchPosts(1)

    expect(fetchMock).toHaveBeenCalledWith(
      "https://example.com/api/posts?page=1",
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
    vi.stubEnv("NEXT_PUBLIC_API_URL", "https://example.com")
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockSinglePost),
    })
    vi.stubGlobal("fetch", fetchMock)

    const { fetchPost: lazyFetchPost } = await vi.importActual<typeof import("@/lib/api")>("@/lib/api")
    await lazyFetchPost("test-slug")

    expect(fetchMock).toHaveBeenCalledWith(
      "https://example.com/api/posts/test-slug",
      expect.any(Object)
    )
  })
})

const mockPost = {
  data: {
    id: 1,
    title: "Admin Post",
    slug: "admin-post",
    body: "<p>Body</p>",
    featured_image: null,
    status: "draft",
    created_at: "2026-07-20T00:00:00.000000Z",
    updated_at: "2026-07-20T00:00:00.000000Z",
  },
}

describe("fetchAdminPost", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("fetches a single post by id", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockPost),
    })
    vi.stubGlobal("fetch", fetchMock)

    const { fetchAdminPost } = await vi.importActual<typeof import("@/lib/api")>("@/lib/api")
    const result = await fetchAdminPost(1)

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/api/admin/posts/1"),
      expect.objectContaining({ credentials: "include" })
    )
    expect(result.title).toBe("Admin Post")
  })

  it("throws NotFoundError on 404", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      status: 404,
      statusText: "Not Found",
    })
    vi.stubGlobal("fetch", fetchMock)

    const { fetchAdminPost, NotFoundError } = await vi.importActual<typeof import("@/lib/api")>("@/lib/api")
    await expect(fetchAdminPost(999)).rejects.toThrow(NotFoundError)
  })
})

describe("updatePost", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("sends PUT request with FormData via _method override", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(undefined) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockPost) })
    vi.stubGlobal("fetch", fetchMock)

    const { updatePost } = await vi.importActual<typeof import("@/lib/api")>("@/lib/api")
    const formData = new FormData()
    formData.append("title", "Updated")
    formData.append("body", "<p>Updated</p>")

    const result = await updatePost(1, formData)

    const secondCallUrl = fetchMock.mock.calls[1][0]
    expect(secondCallUrl).toContain("/api/admin/posts/1")

    const secondCallOptions = fetchMock.mock.calls[1][1]
    expect(secondCallOptions.method).toBe("POST")
    expect(secondCallOptions.body.get("_method")).toBe("PUT")

    expect(result.title).toBe("Admin Post")
  })

  it("throws error on failed response", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(undefined) })
      .mockResolvedValueOnce({
        ok: false,
        json: () => Promise.resolve({ message: "Validation failed.", errors: { title: ["Required"] } }),
      })
    vi.stubGlobal("fetch", fetchMock)

    const { updatePost } = await vi.importActual<typeof import("@/lib/api")>("@/lib/api")
    const formData = new FormData()
    formData.append("title", "")
    formData.append("body", "<p></p>")

    await expect(updatePost(1, formData)).rejects.toEqual(
      expect.objectContaining({ errors: { title: ["Required"] } })
    )
  })
})

describe("deletePost", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("sends DELETE request", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(undefined) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve({ message: "Post deleted." }) })
    vi.stubGlobal("fetch", fetchMock)

    const { deletePost } = await vi.importActual<typeof import("@/lib/api")>("@/lib/api")
    await deletePost(1)

    const secondCallUrl = fetchMock.mock.calls[1][0]
    expect(secondCallUrl).toContain("/api/admin/posts/1")
    expect(fetchMock.mock.calls[1][1].method).toBe("DELETE")
  })
})

describe("publishPost", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("sends PATCH request to publish endpoint", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(undefined) })
      .mockResolvedValueOnce({ ok: true, json: () => Promise.resolve(mockPost) })
    vi.stubGlobal("fetch", fetchMock)

    const { publishPost } = await vi.importActual<typeof import("@/lib/api")>("@/lib/api")
    const result = await publishPost(1)

    const secondCallUrl = fetchMock.mock.calls[1][0]
    expect(secondCallUrl).toContain("/api/admin/posts/1/publish")
    expect(fetchMock.mock.calls[1][1].method).toBe("PATCH")
    expect(result.status).toBe("draft")
  })
})

describe("fetchWithTimeout", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("passes AbortSignal through fetchAdminPosts", async () => {
    const controller = new AbortController()
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: [], meta: { current_page: 1, last_page: 1, per_page: 20, total: 0, from: null, to: null, path: "" } }),
    }))

    const { fetchAdminPosts } = await vi.importActual<typeof import("@/lib/api")>("@/lib/api")
    await fetchAdminPosts(1, controller.signal)

    expect(vi.mocked(fetch)).toHaveBeenCalledWith(
      expect.any(String),
      expect.objectContaining({ signal: expect.any(AbortSignal) })
    )
  })

  it("rejects when signal is already aborted", async () => {
    vi.stubGlobal("fetch", vi.fn((_url: string, options: RequestInit) => {
      if ((options.signal as AbortSignal)?.aborted) {
        return Promise.reject(new DOMException("The operation was aborted", "AbortError"))
      }
      return new Promise(() => {})
    }))

    const { fetchAdminPosts } = await vi.importActual<typeof import("@/lib/api")>("@/lib/api")
    const controller = new AbortController()
    controller.abort()

    await expect(fetchAdminPosts(1, controller.signal)).rejects.toThrow()
  })
})
