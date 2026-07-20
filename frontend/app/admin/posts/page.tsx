"use client"

import { buttonVariants } from "@/components/ui/button"
import { Dialog, DeleteDialogContent } from "@/components/ui/dialog"
import { deletePost, fetchAdminPosts, publishPost, type Post } from "@/lib/api"
import { fetchUser } from "@/lib/auth"
import { cn } from "@/lib/utils"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isAdmin, setIsAdmin] = useState(false)
  const [deletingPost, setDeletingPost] = useState<Post | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [lastPage, setLastPage] = useState(1)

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
        const res = await fetchAdminPosts(currentPage)
        if (!cancelled) {
          setPosts(res.data)
          setTotal(res.meta.total)
          setLastPage(res.meta.last_page)
        }
      } catch {
        if (!cancelled) setError("Failed to load posts.")
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => { cancelled = true }
  }, [currentPage])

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

  function buildPageUrl(page: number): string {
    return `#page-${page}`
  }

  if (loading) {
    return <div className="text-body-md text-ink-light">Loading dispatches...</div>
  }

  if (error) {
    return <div className="text-body-md text-vermillion">{error}</div>
  }

  const publishedCount = posts.filter((p) => p.status === "published").length
  const draftCount = posts.filter((p) => p.status === "draft").length

  return (
    <Dialog open={deletingPost !== null} onOpenChange={(open) => { if (!open) setDeletingPost(null) }}>
      <div>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="font-heading text-2xl font-black text-ink">All Posts</h1>
            <p className="text-caption text-ink-light mt-1">
              Manage your dispatches and publications.
            </p>
          </div>
          {isAdmin && (
            <Link
              href="/admin/posts/create"
              className={cn(buttonVariants({ variant: "vermillion" }), "inline-flex items-center gap-2")}
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
              New Post
            </Link>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <StatCard label="Total" value={total} />
          <StatCard label="Published" value={publishedCount} />
          <StatCard label="Drafts" value={draftCount} />
        </div>

        {posts.length === 0 ? (
          <p className="text-body-md text-ink-light mb-4">
            No dispatches yet. Create your first post to begin publishing.
          </p>
        ) : (
          <div className="border border-rule-light bg-paper overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-paper-dark border-b-2 border-rule">
                    <th className="text-label-caps text-ink-light text-left px-4 py-3">Title</th>
                    <th className="text-label-caps text-ink-light text-left px-4 py-3">Status</th>
                    <th className="text-label-caps text-ink-light text-left px-4 py-3">Date</th>
                    {isAdmin && <th className="text-label-caps text-ink-light text-left px-4 py-3">Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {posts.map((post) => (
                    <tr key={post.id} className="border-b border-rule-light hover:bg-paper-dark transition-colors">
                      <td className="px-4 py-3 text-body-md text-ink font-semibold">{post.title}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={post.status} />
                      </td>
                      <td className="px-4 py-3 text-caption text-ink-light">
                        {new Date(post.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                      </td>
                      {isAdmin && (
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-2">
                            <Link
                              href={`/admin/posts/${post.id}/edit`}
                              className="text-label-caps text-vermillion hover:underline no-underline"
                            >
                              Edit
                            </Link>
                            <button
                              type="button"
                              onClick={() => handlePublishToggle(post)}
                              className="text-label-caps text-ink-light hover:text-vermillion"
                            >
                              {post.status === "published" ? "Unpublish" : "Publish"}
                            </button>
                            <button
                              type="button"
                              onClick={() => setDeletingPost(post)}
                              className="text-label-caps text-ink-light hover:text-vermillion"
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
          </div>
        )}

        {lastPage > 1 && (
          <nav className="py-4 flex items-center justify-center gap-2" aria-label="Pagination">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious
                    href={buildPageUrl(currentPage - 1)}
                    disabled={currentPage <= 1}
                  />
                </PaginationItem>
                {Array.from({ length: lastPage }, (_, i) => i + 1).map((pg) => (
                  <PaginationItem key={pg}>
                    <PaginationLink
                      href={buildPageUrl(pg)}
                      isActive={pg === currentPage}
                      onClick={(e) => { e.preventDefault(); setCurrentPage(pg) }}
                    >
                      {pg}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                <PaginationItem>
                  <PaginationNext
                    href={buildPageUrl(currentPage + 1)}
                    disabled={currentPage >= lastPage}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </nav>
        )}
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
      <p className="text-label-caps text-ink-light mb-1">{label}</p>
      <p className="font-heading text-display-sm font-bold text-ink">{value}</p>
    </div>
  )
}

function StatusBadge({ status }: { status: "draft" | "published" }) {
  if (status === "published") {
    return (
      <span className="inline-block text-label-caps text-white bg-vermillion px-2 py-0.5 rounded-sm">
        Published
      </span>
    )
  }

  return (
    <span className="inline-block text-label-caps text-ink-light bg-paper-dark border border-rule-light px-2 py-0.5 rounded-sm">
      Draft
    </span>
  )
}
