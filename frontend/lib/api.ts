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
