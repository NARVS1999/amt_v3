export function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null
  const match = document.cookie.match(new RegExp(`(^| )${name}=([^;]+)`))
  return match ? decodeURIComponent(match[2]) : null
}

export function withXsrfToken(headers: Record<string, string>): Record<string, string> {
  const token = getCookie("XSRF-TOKEN")
  if (token) {
    headers["X-XSRF-TOKEN"] = token
  }
  return headers
}
