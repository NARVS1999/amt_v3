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

function getApiUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api").replace(/\/+$/, "")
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
    headers: {
      Accept: "application/json",
    },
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
