"use client"

import { ImageUpload } from "@/components/image-upload"
import { RichTextEditor } from "@/components/rich-text-editor"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Dialog, DeleteDialogContent } from "@/components/ui/dialog"
import { fetchAdminPost, getStorageUrl, updatePost, publishPost, deletePost } from "@/lib/api"
import { cn } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function EditPostPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [existingImage, setExistingImage] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [status, setStatus] = useState<"draft" | "published">("draft")
  const [updatedAt, setUpdatedAt] = useState("")
  const [showDelete, setShowDelete] = useState(false)

  useEffect(() => {
    const abortController = new AbortController()

    async function load() {
      try {
        const numericId = parseInt(id, 10)
        const post = await fetchAdminPost(numericId, abortController.signal)
        setTitle(post.title)
        setBody(post.body)
        setExistingImage(post.featured_image)
        setStatus(post.status)
        setUpdatedAt(post.updated_at)
        setLoading(false)
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return
        setNotFound(true)
        setLoading(false)
      }
    }

    load()
    return () => { abortController.abort() }
  }, [id])

  async function handleSubmit() {
    setSaving(true)
    setErrors({})
    setFormError(null)

    const formData = new FormData()
    formData.append("title", title)
    formData.append("body", body)
    if (imageFile) {
      formData.append("featured_image", imageFile)
    }

    try {
      const numericId = parseInt(id, 10)
      await updatePost(numericId, formData)
      router.push("/admin/posts")
    } catch (err: unknown) {
      if (err && typeof err === "object" && "errors" in err) {
        setErrors((err as { errors: Record<string, string[]> }).errors)
      } else {
        const message = err && typeof err === "object" && "message" in err
          ? (err as { message: string }).message
          : "Failed to save post. Please try again."
        setFormError(message)
      }
    } finally {
      setSaving(false)
    }
  }

  async function handlePublishToggle(publishStatus: "draft" | "published") {
    setSaving(true)
    setErrors({})
    setFormError(null)

    try {
      const numericId = parseInt(id, 10)
      await publishPost(numericId)
      setStatus(publishStatus)
      router.push("/admin/posts")
    } catch (err: unknown) {
      if (err && typeof err === "object" && "errors" in err) {
        setErrors((err as { errors: Record<string, string[]> }).errors)
      } else {
        const message = err && typeof err === "object" && "message" in err
          ? (err as { message: string }).message
          : "Failed to update post. Please try again."
        setFormError(message)
      }
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    try {
      const numericId = parseInt(id, 10)
      await deletePost(numericId)
      router.push("/admin/posts")
    } catch {
      setErrors({ email: ["Failed to delete post."] })
    }
  }

  function formatLastUpdated(dateString: string): string {
    const d = new Date(dateString)
    return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }) +
      " at " +
      d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })
  }

  if (loading) {
    return <div className="text-body-md text-ink-light">Loading dispatch...</div>
  }

  if (notFound) {
    return (
      <div>
        <p className="text-body-md text-vermillion mb-4">Dispatch not found.</p>
        <Link href="/admin/posts" className="text-label-caps text-vermillion hover:text-vermillion-dark no-underline">
          &larr; Back to Dispatches
        </Link>
      </div>
    )
  }

  return (
    <Dialog open={showDelete} onOpenChange={(open) => { if (!open) setShowDelete(false) }}>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <Link
            href="/admin/posts"
            className="text-ink-light hover:text-vermillion transition-colors no-underline"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="font-heading text-2xl font-black text-ink">Edit Post</h1>
              <span className={`inline-block text-label-caps px-2 py-0.5 rounded-sm ${status === "published" ? "bg-vermillion text-white" : "text-ink-light bg-paper-dark border border-rule-light"}`}>
                {status === "published" ? "Published" : "Draft"}
              </span>
            </div>
            <p className="text-caption text-ink-light mt-1">
              Last updated: {formatLastUpdated(updatedAt)}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="border border-rule-light bg-paper p-4 sm:p-6">
            <label
              htmlFor="title"
              className="text-label-caps text-ink-light mb-2 block"
            >
              Post Title <span className="text-vermillion">*</span>
            </label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className={cn("font-heading font-bold text-lg", errors.title && "border-vermillion")}
              placeholder="Enter your post title..."
            />
            <p className="text-caption text-ink-light mt-1.5">Maximum 255 characters</p>
            {errors.title && (
              <p className="text-caption text-vermillion mt-1">
                {errors.title[0]}
              </p>
            )}
          </div>

          <div className="border border-rule-light bg-paper p-4 sm:p-6">
            <label className="text-label-caps text-ink-light mb-2 block">
              Content <span className="text-vermillion">*</span>
            </label>
            <RichTextEditor
              key={id}
              content={body}
              onChange={setBody}
              error={errors.body?.[0]}
            />
            {errors.body && (
              <p className="text-caption text-vermillion mt-1">
                {errors.body[0]}
              </p>
            )}
          </div>

          <div className="border border-rule-light bg-paper p-4 sm:p-6">
            <label className="text-label-caps text-ink-light mb-2 block">
              Featured Image <span className="text-ink-light font-normal normal-case">(optional)</span>
            </label>
            {existingImage && !imageFile && (
              <div className="mb-4 border border-rule-light overflow-hidden">
                <Image
                  src={getStorageUrl(existingImage) ?? ""}
                  alt="Current featured image"
                  width={800}
                  height={300}
                  className="w-full h-40 object-cover"
                />
                <div className="bg-paper-dark px-3 py-2 flex items-center justify-between">
                  <span className="text-caption text-ink-light">{existingImage.split("/").pop()}</span>
                  <button
                    type="button"
                    onClick={() => setExistingImage(null)}
                    className="text-label-caps text-vermillion hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
            {(imageFile || !existingImage) && (
              <ImageUpload
                onFileChange={setImageFile}
                error={errors.featured_image?.[0]}
              />
            )}
          </div>

          {formError && (
            <div className="border border-vermillion bg-vermillion/5 p-3 rounded-sm">
              <p className="text-caption text-vermillion">{formError}</p>
            </div>
          )}

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-rule-light">
            <Button
              variant="primary"
              onClick={handleSubmit}
              disabled={saving}
            >
              {saving ? "Saving..." : status === "published" ? "Update Draft" : "Update Draft"}
            </Button>
            {status === "published" && (
              <Button
                variant="vermillion"
                onClick={() => handlePublishToggle("published")}
                disabled={saving}
              >
                Update & Keep Published
              </Button>
            )}
            <Button
              variant="secondary"
              onClick={() => handlePublishToggle(status === "published" ? "draft" : "published")}
              disabled={saving}
            >
              {status === "published" ? "Unpublish" : "Publish"}
            </Button>
            <div className="flex-1" />
            <button
              type="button"
              onClick={() => setShowDelete(true)}
              className="text-label-caps text-ink-light hover:text-vermillion transition-colors"
            >
              Delete Post
            </button>
          </div>
        </div>
      </div>

      {showDelete && (
        <DeleteDialogContent
          postTitle={title}
          onConfirm={handleDelete}
          onCancel={() => setShowDelete(false)}
        />
      )}
    </Dialog>
  )
}
