import { describe, it, expect, vi, beforeEach } from "vitest"
import { loginUser, registerUser, logoutUser, fetchUser } from "@/lib/auth"

const mockUser = {
  data: { id: 1, email: "test@example.com", role: "viewer", created_at: "2026-07-20T00:00:00.000000Z" },
}

function mockFetch(ok: boolean, body: unknown) {
  return vi.fn().mockResolvedValue({
    ok,
    json: () => Promise.resolve(body),
  })
}

describe("loginUser", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("calls POST /api/login with email and password", async () => {
    const fetchMock = mockFetch(true, { message: "Authenticated.", ...mockUser })
    vi.stubGlobal("fetch", fetchMock)

    const result = await loginUser("test@example.com", "password123")

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/api/login"),
      expect.objectContaining({
        method: "POST",
        credentials: "include",
        body: JSON.stringify({ email: "test@example.com", password: "password123" }),
      })
    )
    expect(result.data.email).toBe("test@example.com")
  })

  it("throws validation errors on 422", async () => {
    const errorBody = { message: "Validation failed", errors: { email: ["Invalid email or password."] } }
    const fetchMock = mockFetch(false, errorBody)
    vi.stubGlobal("fetch", fetchMock)

    await expect(loginUser("bad@example.com", "wrong")).rejects.toEqual(errorBody)
  })

  it("calls csrf-cookie before login", async () => {
    const csrfMock = mockFetch(true, undefined)
    const loginMock = mockFetch(true, { message: "Authenticated.", ...mockUser })
    vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce(csrfMock()).mockResolvedValueOnce(loginMock()))

    await loginUser("test@example.com", "password123")
  })
})

describe("registerUser", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("calls POST /api/register with user data", async () => {
    const responseBody = {
      message: "Account created successfully.",
      data: { id: 1, email: "new@example.com", role: "viewer", created_at: "2026-07-20T00:00:00.000000Z" },
    }
    const fetchMock = mockFetch(true, responseBody)
    vi.stubGlobal("fetch", fetchMock)

    const result = await registerUser("new@example.com", "password123", "password123")

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/api/register"),
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify({
          email: "new@example.com",
          password: "password123",
          password_confirmation: "password123",
        }),
      })
    )
    expect(result.data.email).toBe("new@example.com")
  })

  it("throws validation errors", async () => {
    const errorBody = { message: "Validation failed", errors: { email: ["The email has already been taken."] } }
    const fetchMock = mockFetch(false, errorBody)
    vi.stubGlobal("fetch", fetchMock)

    await expect(registerUser("taken@example.com", "password123", "password123")).rejects.toEqual(errorBody)
  })
})

describe("logoutUser", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("calls POST /api/logout", async () => {
    const fetchMock = mockFetch(true, { message: "Logged out." })
    vi.stubGlobal("fetch", fetchMock)

    await logoutUser()

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/api/logout"),
      expect.objectContaining({ method: "POST", credentials: "include" })
    )
  })
})

describe("fetchUser", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("returns the authenticated user", async () => {
    const fetchMock = mockFetch(true, mockUser)
    vi.stubGlobal("fetch", fetchMock)

    const user = await fetchUser()

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining("/api/user"),
      expect.objectContaining({ credentials: "include" })
    )
    expect(user.email).toBe("test@example.com")
  })

  it("throws if not authenticated", async () => {
    const fetchMock = mockFetch(false, { message: "Unauthenticated." })
    vi.stubGlobal("fetch", fetchMock)

    await expect(fetchUser()).rejects.toThrow("Not authenticated")
  })
})
