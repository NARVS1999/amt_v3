export interface Post {
  id: number
  title: string
  slug: string
  body: string
  featured_image: string | null
  status: "draft" | "published"
  created_at: string
  updated_at: string
}

export interface PaginationMeta {
  current_page: number
  from: number | null
  last_page: number
  path: string
  per_page: number
  to: number | null
  total: number
}

export interface PostsResponse {
  data: Post[]
  meta: PaginationMeta
}

import { withXsrfToken } from "./cookie"

function getApiUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api").replace(/\/+$/, "")
}

export function getStorageUrl(path: string | null): string | null {
  if (!path) return null
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api"
  const appUrl = baseUrl.replace(/\/api\/?$/, "")
  return `${appUrl}/storage/${path}`
}

export async function fetchPost(slug: string): Promise<Post> {
  const apiUrl = getApiUrl()
  const res = await fetch(`${apiUrl}/posts/${slug}`, {
    next: { revalidate: 60 },
  })

  if (res.status === 404) {
    throw new NotFoundError(`Post not found: ${slug}`)
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch post: ${res.statusText}`)
  }

  const json = await res.json()
  return json.data
}

export class NotFoundError extends Error {
  constructor(message: string) {
    super(message)
    this.name = "NotFoundError"
  }
}

export async function fetchPosts(page: number = 1): Promise<PostsResponse> {
  const apiUrl = getApiUrl()
  const res = await fetch(`${apiUrl}/posts?page=${page}`, {
    next: { revalidate: 60 },
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch posts: ${res.statusText}`)
  }

  return res.json()
}

export async function fetchAdminPosts(page: number = 1): Promise<PostsResponse> {
  const apiUrl = getApiUrl()
  const res = await fetch(`${apiUrl}/admin/posts?page=${page}`, {
    credentials: "include",
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch admin posts: ${res.statusText}`)
  }

  return res.json()
}

export async function createPost(formData: FormData): Promise<Post> {
  const apiUrl = getApiUrl()

  await fetch(`${apiUrl.replace('/api', '')}/sanctum/csrf-cookie`, {
    credentials: "include",
  })

  const res = await fetch(`${apiUrl}/admin/posts`, {
    method: "POST",
    credentials: "include",
    headers: withXsrfToken({ Accept: "application/json" }),
    body: formData,
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Failed to create post." }))
    throw error
  }

  const json = await res.json()
  return json.data
}

export async function fetchAdminPost(id: number): Promise<Post> {
  const apiUrl = getApiUrl()
  const res = await fetch(`${apiUrl}/admin/posts/${id}`, {
    credentials: "include",
  })

  if (res.status === 404) {
    throw new NotFoundError(`Post not found: ${id}`)
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch admin post: ${res.statusText}`)
  }

  const json = await res.json()
  return json.data
}

export async function updatePost(id: number, formData: FormData): Promise<Post> {
  const apiUrl = getApiUrl()

  await fetch(`${apiUrl.replace('/api', '')}/sanctum/csrf-cookie`, {
    credentials: "include",
  })

  formData.append("_method", "PUT")

  const res = await fetch(`${apiUrl}/admin/posts/${id}`, {
    method: "POST",
    credentials: "include",
    headers: withXsrfToken({ Accept: "application/json" }),
    body: formData,
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Failed to update post." }))
    throw error
  }

  const json = await res.json()
  return json.data
}

export async function deletePost(id: number): Promise<void> {
  const apiUrl = getApiUrl()

  await fetch(`${apiUrl.replace('/api', '')}/sanctum/csrf-cookie`, {
    credentials: "include",
  })

  const res = await fetch(`${apiUrl}/admin/posts/${id}`, {
    method: "DELETE",
    credentials: "include",
    headers: withXsrfToken({ Accept: "application/json" }),
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Failed to delete post." }))
    throw error
  }
}

export interface User {
  id: number
  email: string
  role: "admin" | "viewer"
  created_at: string
}

export interface UsersResponse {
  data: User[]
}

export async function fetchUsers(): Promise<UsersResponse> {
  const apiUrl = getApiUrl()
  const res = await fetch(`${apiUrl}/admin/users`, {
    credentials: "include",
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch users: ${res.statusText}`)
  }

  return res.json()
}

export async function updateUserRole(id: number, role: string): Promise<User> {
  const apiUrl = getApiUrl()

  await fetch(`${apiUrl.replace('/api', '')}/sanctum/csrf-cookie`, {
    credentials: "include",
  })

  const res = await fetch(`${apiUrl}/admin/users/${id}/role`, {
    method: "PATCH",
    credentials: "include",
    headers: withXsrfToken({ Accept: "application/json", "Content-Type": "application/json" }),
    body: JSON.stringify({ role }),
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Failed to update user role." }))
    throw error
  }

  const json = await res.json()
  return json.data
}

export async function publishPost(id: number): Promise<Post> {
  const apiUrl = getApiUrl()

  await fetch(`${apiUrl.replace('/api', '')}/sanctum/csrf-cookie`, {
    credentials: "include",
  })

  const res = await fetch(`${apiUrl}/admin/posts/${id}/publish`, {
    method: "PATCH",
    credentials: "include",
    headers: withXsrfToken({ Accept: "application/json", "Content-Type": "application/json" }),
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: "Failed to toggle publish status." }))
    throw error
  }

  const json = await res.json()
  return json.data
}
