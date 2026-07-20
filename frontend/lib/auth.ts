export interface User {
  id: number
  email: string
  role: "admin" | "viewer"
  created_at: string
}

import { getApiUrl } from "./api"
import { fetchWithTimeout } from "./fetch-with-timeout"
import { withXsrfToken } from "./cookie"

async function csrfCookie(signal?: AbortSignal): Promise<void> {
  await fetchWithTimeout(`${getApiUrl()}/sanctum/csrf-cookie`, {
    credentials: "include",
    signal,
  })
}

function getCommonInit(method: string, body?: unknown): RequestInit {
  return {
    method,
    headers: withXsrfToken({ "Content-Type": "application/json", Accept: "application/json" }),
    credentials: "include" as const,
    body: body ? JSON.stringify(body) : undefined,
  }
}

export interface AuthResponse {
  message: string
  data: User
}

export interface ValidationError {
  message: string
  errors: Record<string, string[]>
}

export async function registerUser(
  email: string,
  password: string,
  password_confirmation: string,
  signal?: AbortSignal
): Promise<AuthResponse> {
  await csrfCookie(signal)
  const res = await fetchWithTimeout(
    `${getApiUrl()}/api/register`,
    { ...getCommonInit("POST", { email, password, password_confirmation }), signal }
  )
  if (!res.ok) {
    const error = await res.json()
    throw error
  }
  return res.json()
}

export async function loginUser(email: string, password: string, signal?: AbortSignal): Promise<AuthResponse> {
  await csrfCookie(signal)
  const res = await fetchWithTimeout(
    `${getApiUrl()}/api/login`,
    { ...getCommonInit("POST", { email, password }), signal }
  )
  if (!res.ok) {
    const error = await res.json()
    throw error
  }
  return res.json()
}

export async function logoutUser(signal?: AbortSignal): Promise<void> {
  await csrfCookie(signal)
  await fetchWithTimeout(`${getApiUrl()}/api/logout`, { ...getCommonInit("POST"), signal })
}

export async function fetchUser(signal?: AbortSignal): Promise<User> {
  const res = await fetchWithTimeout(`${getApiUrl()}/api/user`, {
    credentials: "include",
    signal,
  })
  if (!res.ok) {
    throw new Error("Not authenticated")
  }
  const json = await res.json()
  return json.data
}
