"use client"

import { buttonVariants } from "@/components/ui/button"
import { Dialog, DeleteDialogContent } from "@/components/ui/dialog"
import { deletePost, fetchAdminPosts, publishPost, type Post } from "@/lib/api"
import { fetchUser } from "@/lib/auth"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [deletingPost, setDeletingPost] = useState<Post | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const user = await fetchUser()
        if (!cancelled) setIsAdmin(user.role === "admin")
      } catch {
        if (!cancelled) {
          setError("Not authenticated.")
          setLoading(false)
        }
        return
      }

      try {
        const res = await fetchAdminPosts(1)
        if (!cancelled) {
          setPosts(res.data)
          setTotal(res.meta.total)
        }
      } catch {
        if (!cancelled) setError("Failed to load posts.")
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => { cancelled = true }
  }, [])

  async function handlePublishToggle(post: Post) {
    const previous = posts
    setPosts((prev) =>
      prev.map((p) =>
        p.id === post.id
          ? { ...p, status: p.status === "published" ? "draft" as const : "published" as const }
          : p
      )
    )

    try {
      await publishPost(post.id)
    } catch {
      setPosts(previous)
    }
  }

  async function handleDelete() {
    if (!deletingPost) return

    const postId = deletingPost.id
    setDeletingPost(null)

    try {
      await deletePost(postId)
      setPosts((prev) => prev.filter((p) => p.id !== postId))
      setTotal((prev) => prev - 1)
    } catch {
      setError("Failed to delete dispatch.")
    }
  }

  if (loading) {
    return <div className="font-serif text-body-md text-ink-light">Loading dispatches...</div>
  }

  if (error) {
    return <div className="font-serif text-body-md text-vermillion">{error}</div>
  }

  const publishedCount = posts.filter((p) => p.status === "published").length
  const draftCount = posts.filter((p) => p.status === "draft").length

  if (posts.length === 0) {
    return (
      <div>
        <div className="grid grid-cols-3 gap-4 mb-8">
          <StatCard label="Total" value={0} />
          <StatCard label="Published" value={0} />
          <StatCard label="Drafts" value={0} />
        </div>
        <p className="font-serif text-body-md text-ink-light mb-4">
          No dispatches yet. Create your first post to begin publishing.
        </p>
        {isAdmin && (
          <Link
            href="/admin/posts/create"
            className={cn(buttonVariants({ variant: "vermillion" }), "inline-flex")}
          >
            New Post
          </Link>
        )}
      </div>
    )
  }

  return (
    <Dialog open={deletingPost !== null} onOpenChange={(open) => { if (!open) setDeletingPost(null) }}>
      <div>
        <div className="grid grid-cols-3 gap-4 mb-8">
          <StatCard label="Total" value={total} />
          <StatCard label="Published" value={publishedCount} />
          <StatCard label="Drafts" value={draftCount} />
        </div>

        <div className="hidden md:block">
          <table className="w-full border-collapse font-serif text-body-md">
            <thead>
              <tr className="bg-paper-dark border-b-2 border-rule">
                <th className="font-ui text-label-caps text-ink-light text-left px-4 py-3">Title</th>
                <th className="font-ui text-label-caps text-ink-light text-left px-4 py-3">Status</th>
                <th className="font-ui text-label-caps text-ink-light text-left px-4 py-3">Date</th>
                {isAdmin && <th className="font-ui text-label-caps text-ink-light text-left px-4 py-3">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.id} className="border-b border-rule-light hover:bg-paper-dark transition-colors">
                  <td className="px-4 py-3 text-ink">{post.title}</td>
                  <td className="px-4 py-3">
                    <StatusBadge status={post.status} />
                  </td>
                  <td className="px-4 py-3 text-ink-light">
                    {new Date(post.created_at).toLocaleDateString()}
                  </td>
                  {isAdmin && (
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => handlePublishToggle(post)}
                          className={buttonVariants({ variant: "secondary", size: "sm" })}
                        >
                          {post.status === "published" ? "Unpublish" : "Publish"}
                        </button>
                        <Link
                          href={`/admin/posts/${post.id}/edit`}
                          className={buttonVariants({ variant: "secondary", size: "sm" })}
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeletingPost(post)}
                          className={buttonVariants({ variant: "secondary", size: "sm" })}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="md:hidden space-y-3">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              isAdmin={isAdmin}
              onPublishToggle={handlePublishToggle}
              onDelete={setDeletingPost}
            />
          ))}
        </div>
      </div>

      {deletingPost && (
        <DeleteDialogContent
          postTitle={deletingPost.title}
          onConfirm={handleDelete}
          onCancel={() => setDeletingPost(null)}
        />
      )}
    </Dialog>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="border border-rule-light rounded-sm p-4 bg-paper">
      <p className="font-ui text-label-caps text-ink-light mb-1">{label}</p>
      <p className="font-heading text-display-sm font-bold text-ink">{value}</p>
    </div>
  )
}

function StatusBadge({ status }: { status: "draft" | "published" }) {
  if (status === "published") {
    return (
      <span className="inline-block font-ui text-label-caps text-white bg-vermillion px-2 py-0.5 rounded-sm">
        Published
      </span>
    )
  }

  return (
    <span className="inline-block font-ui text-label-caps text-ink-light bg-paper-dark border border-rule-light px-2 py-0.5 rounded-sm">
      Draft
    </span>
  )
}

function PostCard({
  post,
  isAdmin,
  onPublishToggle,
  onDelete,
}: {
  post: Post
  isAdmin: boolean
  onPublishToggle: (post: Post) => void
  onDelete: (post: Post) => void
}) {
  return (
    <div className="border border-rule-light rounded-sm p-4 bg-paper space-y-2">
      <p className="font-serif text-body-md text-ink font-bold">{post.title}</p>
      <div className="flex items-center gap-2">
        <StatusBadge status={post.status} />
        <span className="font-ui text-caption text-ink-light">
          {new Date(post.created_at).toLocaleDateString()}
        </span>
      </div>
      {isAdmin && (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onPublishToggle(post)}
            className={buttonVariants({ variant: "secondary", size: "sm" })}
          >
            {post.status === "published" ? "Unpublish" : "Publish"}
          </button>
          <Link
            href={`/admin/posts/${post.id}/edit`}
            className={buttonVariants({ variant: "secondary", size: "sm" })}
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDelete(post)}
            className={buttonVariants({ variant: "secondary", size: "sm" })}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  )
}
