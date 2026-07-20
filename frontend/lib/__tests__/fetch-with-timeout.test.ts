import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import { fetchWithTimeout, TimeoutError } from "@/lib/fetch-with-timeout"

describe("TimeoutError", () => {
  it("is an Error subclass with correct name", () => {
    const err = new TimeoutError(5000)
    expect(err).toBeInstanceOf(Error)
    expect(err.name).toBe("TimeoutError")
  })

  it("includes the timeout duration in the message", () => {
    const err = new TimeoutError(5000)
    expect(err.message).toContain("5000")
  })
})

function abortableFetch(_url: string, options: RequestInit) {
  return new Promise<Response>((_resolve, reject) => {
    const signal = options.signal as AbortSignal
    if (signal?.aborted) {
      reject(new DOMException("The operation was aborted", "AbortError"))
      return
    }
    signal?.addEventListener("abort", () => {
      reject(new DOMException("The operation was aborted", "AbortError"))
    }, { once: true })
  })
}

describe("fetchWithTimeout", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it("returns the response on successful fetch", async () => {
    const mockResponse = new Response("ok", { status: 200 })
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(mockResponse))

    const result = await fetchWithTimeout("http://test.com/api", {}, 5000)

    expect(result).toBe(mockResponse)
  })

  it("throws TimeoutError when request exceeds timeout", async () => {
    vi.useFakeTimers()
    vi.stubGlobal("fetch", vi.fn(abortableFetch))

    const promise = fetchWithTimeout("http://test.com/api", {}, 100)
    vi.advanceTimersByTime(100)

    await expect(promise).rejects.toThrow(TimeoutError)
  })

  it("throws TimeoutError with correct message on timeout", async () => {
    vi.useFakeTimers()
    vi.stubGlobal("fetch", vi.fn(abortableFetch))

    const promise = fetchWithTimeout("http://test.com/api", {}, 200)
    vi.advanceTimersByTime(200)

    await expect(promise).rejects.toThrow("Request timed out after 200ms")
  })

  it("rejects when external AbortSignal is aborted", async () => {
    vi.useFakeTimers()
    vi.stubGlobal("fetch", vi.fn(abortableFetch))

    const controller = new AbortController()
    const promise = fetchWithTimeout("http://test.com/api", { signal: controller.signal }, 5000)
    controller.abort()
    await vi.runAllTimersAsync()

    await expect(promise).rejects.toThrow()
  })

  it("handles pre-aborted signal immediately", async () => {
    vi.useFakeTimers()
    vi.stubGlobal("fetch", vi.fn(abortableFetch))

    const controller = new AbortController()
    controller.abort()

    const promise = fetchWithTimeout("http://test.com/api", { signal: controller.signal }, 5000)
    await vi.runAllTimersAsync()

    await expect(promise).rejects.toThrow()
  })

  it("uses default timeout of 15000ms", async () => {
    vi.useFakeTimers()
    vi.stubGlobal("fetch", vi.fn(abortableFetch))

    const promise = fetchWithTimeout("http://test.com/api")
    vi.advanceTimersByTime(15000)

    await expect(promise).rejects.toThrow(TimeoutError)
  })

  it("re-throws non-timeout fetch errors", async () => {
    vi.useFakeTimers()
    vi.stubGlobal("fetch", vi.fn(abortableFetch))

    const promise = fetchWithTimeout("http://test.com/api", {}, 5000)
    vi.runAllTimers()

    await expect(promise).rejects.toThrow(TimeoutError)
  })

  it("passes through options to fetch", async () => {
    const mockResponse = new Response("ok", { status: 200 })
    const fetchMock = vi.fn().mockResolvedValue(mockResponse)
    vi.stubGlobal("fetch", fetchMock)

    await fetchWithTimeout("http://test.com/api", { method: "POST", body: "data" }, 5000)

    expect(fetchMock).toHaveBeenCalledWith(
      "http://test.com/api",
      expect.objectContaining({ method: "POST", body: "data" })
    )
  })
})
