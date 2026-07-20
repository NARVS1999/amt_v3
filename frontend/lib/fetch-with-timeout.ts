export class TimeoutError extends Error {
  constructor(timeoutMs: number) {
    super(`Request timed out after ${timeoutMs}ms`)
    this.name = "TimeoutError"
  }
}

export async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs = 15_000
): Promise<Response> {
  const controller = new AbortController()
  let timedOut = false
  const timeoutId = setTimeout(() => {
    timedOut = true
    controller.abort()
  }, timeoutMs)

  const signal = options.signal
  if (signal?.aborted) {
    controller.abort()
  }

  const onAbort = () => controller.abort()
  if (signal && !signal.aborted) {
    signal.addEventListener("abort", onAbort, { once: true })
  }

  try {
    const res = await fetch(url, { ...options, signal: controller.signal })
    return res
  } catch (err) {
    if (timedOut) {
      throw new TimeoutError(timeoutMs)
    }
    throw err
  } finally {
    clearTimeout(timeoutId)
    if (signal) {
      signal.removeEventListener("abort", onAbort)
    }
  }
}
