export interface User {
  id: number
  email: string
  role: "admin" | "viewer"
  created_at: string
}

function getApiUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/+$/, "")
}

async function csrfCookie(): Promise<void> {
  await fetch(`${getApiUrl()}/sanctum/csrf-cookie`, {
    credentials: "include",
  })
}

import { withXsrfToken } from "./cookie"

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
  password_confirmation: string
): Promise<AuthResponse> {
  await csrfCookie()
  const res = await fetch(
    `${getApiUrl()}/api/register`,
    getCommonInit("POST", { email, password, password_confirmation })
  )
  if (!res.ok) {
    const error = await res.json()
    throw error
  }
  return res.json()
}

export async function loginUser(email: string, password: string): Promise<AuthResponse> {
  await csrfCookie()
  const res = await fetch(
    `${getApiUrl()}/api/login`,
    getCommonInit("POST", { email, password })
  )
  if (!res.ok) {
    const error = await res.json()
    throw error
  }
  return res.json()
}

export async function logoutUser(): Promise<void> {
  await csrfCookie()
  await fetch(`${getApiUrl()}/api/logout`, getCommonInit("POST"))
}

export async function fetchUser(): Promise<User> {
  const res = await fetch(`${getApiUrl()}/api/user`, {
    credentials: "include",
  })
  if (!res.ok) {
    throw new Error("Not authenticated")
  }
  const json = await res.json()
  return json.data
}
