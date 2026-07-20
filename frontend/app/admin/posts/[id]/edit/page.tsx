"use client"

import { ImageUpload } from "@/components/image-upload"
import { RichTextEditor } from "@/components/rich-text-editor"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { fetchAdminPost, getStorageUrl, updatePost } from "@/lib/api"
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
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    async function load() {
      try {
        const numericId = parseInt(id, 10)
        const post = await fetchAdminPost(numericId)
        setTitle(post.title)
        setBody(post.body)
        setExistingImage(post.featured_image)
      } catch {
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }

    load()
  }, [id])

  async function handleSubmit() {
    setSaving(true)
    setErrors({})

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
      }
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div className="font-serif text-body-md text-ink-light">Loading dispatch...</div>
  }

  if (notFound) {
    return (
      <div>
        <p className="font-serif text-body-md text-vermillion mb-4">Dispatch not found.</p>
        <Link href="/admin/posts" className="font-ui text-label-caps text-vermillion hover:text-vermillion-dark">
          &larr; Back to Dispatches
        </Link>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="font-heading text-display-sm font-bold text-ink mb-8">
        Edit Dispatch
      </h1>

      <div className="space-y-6">
        <div>
          <label
            htmlFor="title"
            className="font-ui text-label-caps text-ink-light mb-1 block"
          >
            Headline
          </label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={cn(errors.title && "border-vermillion")}
            placeholder="Enter the headline..."
          />
          {errors.title && (
            <p className="font-ui text-label-caps text-vermillion mt-1">
              {errors.title[0]}
            </p>
          )}
        </div>

        <div>
          <label className="font-ui text-label-caps text-ink-light mb-1 block">
            Body
          </label>
          <RichTextEditor
            content={body}
            onChange={setBody}
            error={errors.body?.[0]}
          />
          {errors.body && (
            <p className="font-ui text-label-caps text-vermillion mt-1">
              {errors.body[0]}
            </p>
          )}
        </div>

        <div>
          <label className="font-ui text-label-caps text-ink-light mb-1 block">
            Featured Image
          </label>
          {existingImage && !imageFile && (
            <div className="mb-3">
              <Image
                src={getStorageUrl(existingImage) ?? ""}
                alt="Current featured image"
                width={200}
                height={128}
                className="h-32 w-auto object-cover rounded-sm border border-rule-light mb-2"
              />
              <p className="font-serif text-caption text-ink-light mb-1">
                Current image
              </p>
              <button
                type="button"
                onClick={() => setExistingImage(null)}
                className="font-ui text-label-caps text-vermillion hover:text-vermillion-dark"
              >
                Replace image
              </button>
            </div>
          )}
          {(imageFile || !existingImage) && (
            <ImageUpload
              onFileChange={setImageFile}
              error={errors.featured_image?.[0]}
            />
          )}
        </div>

        <div className="flex gap-3 pt-4">
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </Button>
          <Link
            href="/admin/posts"
            className={buttonVariants({ variant: "secondary" })}
          >
            Cancel
          </Link>
        </div>
      </div>
    </div>
  )
}
