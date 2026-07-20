"use client"

import { cn } from "@/lib/utils"
import { useEditor, EditorContent, type Editor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Bold from "@tiptap/extension-bold"
import Italic from "@tiptap/extension-italic"
import Heading from "@tiptap/extension-heading"
import BulletList from "@tiptap/extension-bullet-list"
import LinkExtension from "@tiptap/extension-link"
import { useEffect } from "react"

interface RichTextEditorProps {
  content: string
  onChange: (html: string) => void
  error?: string
}

export function RichTextEditor({ content, onChange, error }: RichTextEditorProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bold: false,
        italic: false,
        heading: false,
        bulletList: false,
      }),
      Bold,
      Italic,
      Heading.configure({ levels: [1, 2] }),
      BulletList,
      LinkExtension.configure({ openOnClick: false }),
    ],
    content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class:
          "prose prose-sm max-w-none font-serif text-body-md text-ink focus-visible:outline-none min-h-[300px] px-3 py-2",
      },
    },
  })

  useEffect(() => {
    if (editor && content && content !== editor.getHTML()) {
      editor.commands.setContent(content, { emitUpdate: false })
    }
  }, [editor, content])

  return (
    <div
      className={cn(
        "border rounded-sm",
        error ? "border-vermillion" : "border-rule-light"
      )}
    >
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  )
}

function Toolbar({ editor }: { editor: Editor | null }) {
  if (!editor) return null

  const addLink = () => {
    const url = window.prompt("Enter URL")
    if (url) {
      editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run()
    }
  }

  return (
    <div className="flex flex-wrap gap-1 border-b border-rule-light px-3 py-2">
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBold().run()}
        active={editor.isActive("bold")}
        label="Bold"
      >
        <strong className="text-xs">B</strong>
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleItalic().run()}
        active={editor.isActive("italic")}
        label="Italic"
      >
        <em className="text-xs">I</em>
      </ToolbarButton>
      <div className="w-px bg-rule-light mx-1 self-stretch" />
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        active={editor.isActive("heading", { level: 1 })}
        label="Heading 1"
      >
        <span className="text-xs font-bold">H1</span>
      </ToolbarButton>
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        active={editor.isActive("heading", { level: 2 })}
        label="Heading 2"
      >
        <span className="text-xs font-bold">H2</span>
      </ToolbarButton>
      <div className="w-px bg-rule-light mx-1 self-stretch" />
      <ToolbarButton
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        active={editor.isActive("bulletList")}
        label="List"
      >
        <span className="text-xs">≡</span>
      </ToolbarButton>
      <ToolbarButton
        onClick={addLink}
        active={editor.isActive("link")}
        label="Link"
      >
        <span className="text-xs underline">L</span>
      </ToolbarButton>
    </div>
  )
}

function ToolbarButton({
  onClick,
  active,
  label,
  children,
}: {
  onClick: () => void
  active: boolean
  label: string
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={cn(
        "h-7 w-7 flex items-center justify-center rounded-sm transition-colors font-ui text-label-caps",
        active
          ? "bg-vermillion text-white"
          : "text-ink-light hover:bg-paper-dark hover:text-ink"
      )}
    >
      {children}
    </button>
  )
}
