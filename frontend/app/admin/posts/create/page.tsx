"use client"

import { ImageUpload } from "@/components/image-upload"
import { RichTextEditor } from "@/components/rich-text-editor"
import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createPost } from "@/lib/api"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function CreatePostPage() {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("<p></p>")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [saving, setSaving] = useState<"draft" | "published" | null>(null)

  async function handleSubmit(status: "draft" | "published") {
    setSaving(status)
    setErrors({})

    const formData = new FormData()
    formData.append("title", title)
    formData.append("body", body)
    formData.append("status", status)
    if (imageFile) {
      formData.append("featured_image", imageFile)
    }

    try {
      await createPost(formData)
      router.push("/admin/posts")
    } catch (err: unknown) {
      if (err && typeof err === "object" && "errors" in err) {
        setErrors((err as { errors: Record<string, string[]> }).errors)
      }
    } finally {
      setSaving(null)
    }
  }

  return (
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
        <div>
          <h1 className="font-heading text-2xl font-black text-ink">Create New Post</h1>
          <p className="text-caption text-ink-light mt-1">Draft a new dispatch for publication.</p>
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
          <ImageUpload
            onFileChange={setImageFile}
            error={errors.featured_image?.[0]}
          />
          <p className="text-caption text-ink-light mt-1.5">PNG, JPG, WEBP up to 5MB</p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-rule-light">
          <Button
            variant="primary"
            onClick={() => handleSubmit("draft")}
            disabled={saving !== null}
          >
            {saving === "draft" ? "Saving..." : "Save as Draft"}
          </Button>
          <Button
            variant="vermillion"
            onClick={() => handleSubmit("published")}
            disabled={saving !== null}
          >
            {saving === "published" ? "Saving..." : "Save & Publish"}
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
