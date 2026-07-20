"use client"

import { cn } from "@/lib/utils"
import { useRef, useState } from "react"

interface ImageUploadProps {
  onFileChange: (file: File | null) => void
  error?: string
}

export function ImageUpload({ onFileChange, error }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [dragOver, setDragOver] = useState(false)

  const handleFile = (file: File | null) => {
    if (!file) {
      setFileName(null)
      setPreview(null)
      onFileChange(null)
      return
    }

    setFileName(file.name)
    onFileChange(file)

    const reader = new FileReader()
    reader.onload = (e) => {
      setPreview(e.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const file = e.dataTransfer.files[0]
    if (file && file.type.startsWith("image/")) {
      handleFile(file)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
  }

  const handleRemove = () => {
    setFileName(null)
    setPreview(null)
    onFileChange(null)
    if (inputRef.current) {
      inputRef.current.value = ""
    }
  }

  return (
    <div>
      <label className="font-ui text-label-caps text-ink-light mb-1 block">
        Featured Image
      </label>
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "border-2 border-dashed rounded-sm p-6 text-center cursor-pointer transition-colors",
          dragOver
            ? "border-vermillion bg-vermillion/5"
            : error
              ? "border-vermillion"
              : "border-rule-light hover:border-ink-light",
          fileName ? "p-3" : "p-6"
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/gif,image/webp"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0] ?? null)}
        />

        {preview ? (
          <div className="flex items-center gap-3">
            <img
              src={preview}
              alt="Preview"
              className="h-16 w-16 object-cover rounded-sm border border-rule-light"
            />
            <div className="flex-1 text-left">
              <p className="font-serif text-body-md text-ink truncate">{fileName}</p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  handleRemove()
                }}
                className="font-ui text-label-caps text-vermillion hover:text-vermillion-dark mt-1"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <p className="font-serif text-body-md text-ink-light">
            Click to browse or drag and drop an image
          </p>
        )}
      </div>
      {error && (
        <p className="font-ui text-label-caps text-vermillion mt-1">{error}</p>
      )}
    </div>
  )
}
