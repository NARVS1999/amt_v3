"use client"

import { ImageUpload } from "@/components/image-upload"
import { RichTextEditor } from "@/components/rich-text-editor"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { createPost } from "@/lib/api"
import { cn } from "@/lib/utils"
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
      <h1 className="font-heading text-display-sm font-bold text-ink mb-8">
        New Dispatch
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

        <ImageUpload
          onFileChange={setImageFile}
          error={errors.featured_image?.[0]}
        />

        <div className="flex gap-3 pt-4">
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
        </div>
      </div>
    </div>
  )
}
