import { describe, it, expect, vi, beforeEach } from "vitest"
import { getCookie, withXsrfToken } from "@/lib/cookie"

describe("getCookie", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it("returns null when cookie does not exist", () => {
    Object.defineProperty(document, "cookie", { value: "", writable: true, configurable: true })
    expect(getCookie("nonexistent")).toBeNull()
  })

  it("returns the cookie value when it exists", () => {
    Object.defineProperty(document, "cookie", { value: "XSRF-TOKEN=abc123", writable: true, configurable: true })
    expect(getCookie("XSRF-TOKEN")).toBe("abc123")
  })

  it("finds the correct cookie among multiple cookies", () => {
    Object.defineProperty(document, "cookie", {
      value: "foo=bar; XSRF-TOKEN=secret123; baz=qux",
      writable: true,
      configurable: true,
    })
    expect(getCookie("XSRF-TOKEN")).toBe("secret123")
  })

  it("decodes URL-encoded cookie values", () => {
    Object.defineProperty(document, "cookie", {
      value: "token=hello%20world",
      writable: true,
      configurable: true,
    })
    expect(getCookie("token")).toBe("hello world")
  })

  it("returns null when document is undefined", () => {
    const origDoc = globalThis.document
    Object.defineProperty(globalThis, "document", { value: undefined, writable: true, configurable: true })
    expect(getCookie("XSRF-TOKEN")).toBeNull()
    Object.defineProperty(globalThis, "document", { value: origDoc, writable: true, configurable: true })
  })
})

describe("withXsrfToken", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
  })

  it("adds X-XSRF-TOKEN header when XSRF-TOKEN cookie exists", () => {
    Object.defineProperty(document, "cookie", {
      value: "XSRF-TOKEN=the-token",
      writable: true,
      configurable: true,
    })
    const result = withXsrfToken({ "Content-Type": "application/json" })
    expect(result).toEqual({
      "Content-Type": "application/json",
      "X-XSRF-TOKEN": "the-token",
    })
  })

  it("returns headers unchanged when no XSRF-TOKEN cookie", () => {
    Object.defineProperty(document, "cookie", {
      value: "",
      writable: true,
      configurable: true,
    })
    const result = withXsrfToken({ Accept: "application/json" })
    expect(result).toEqual({ Accept: "application/json" })
  })

  it("mutates and returns the original headers object", () => {
    Object.defineProperty(document, "cookie", {
      value: "XSRF-TOKEN=token123",
      writable: true,
      configurable: true,
    })
    const original = { "Content-Type": "application/json" }
    const result = withXsrfToken(original)
    expect(result).toBe(original)
    expect(result["X-XSRF-TOKEN"]).toBe("token123")
  })

  it("overwrites existing X-XSRF-TOKEN header if present", () => {
    Object.defineProperty(document, "cookie", {
      value: "XSRF-TOKEN=new-token",
      writable: true,
      configurable: true,
    })
    const result = withXsrfToken({ "X-XSRF-TOKEN": "old-token" })
    expect(result["X-XSRF-TOKEN"]).toBe("new-token")
  })
})
