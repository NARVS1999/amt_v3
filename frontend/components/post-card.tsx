import Link from "next/link"
import type { Post } from "@/lib/api"
import {
  Card,
  CardContent,
} from "@/components/ui/card"

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}

function truncateExcerpt(body: string, maxLength = 150): string {
  if (body.length <= maxLength) return body
  return body.slice(0, maxLength) + "..."
}

interface PostCardProps {
  post: Post
}

export function PostCard({ post }: PostCardProps) {
  const excerpt = truncateExcerpt(post.body)

  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <Card>
        <div className="aspect-[16/9] bg-paper-dark border-b border-rule-light overflow-hidden">
          <div className="w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
            <p className="text-caption text-ink-light">
              {post.featured_image ? "Featured Image" : "Image"}
            </p>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="text-display-sm text-ink mb-2 transition-colors duration-200 group-hover:text-vermillion">
            {post.title}
          </h3>
          <p className="text-body-md text-ink-light mb-3">
            {excerpt}
          </p>
          <p className="text-caption text-ink-light">
            {formatDate(post.created_at)}
          </p>
        </CardContent>
      </Card>
    </Link>
  )
}
