import Link from "next/link"
import Image from "next/image"
import type { Post } from "@/lib/api"
import { getStorageUrl } from "@/lib/api"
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
  const imageUrl = getStorageUrl(post.featured_image)

  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <Card>
        <div className="aspect-[16/9] bg-paper-dark border-b border-rule-light overflow-hidden">
          {imageUrl ? (
            <div className="relative w-full h-full overflow-hidden">
              <Image
                src={imageUrl}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          ) : (
            <div className="w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
              <p className="text-caption text-ink-light">No Image</p>
            </div>
          )}
        </div>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-label-caps text-vermillion">Dispatch</span>
            <span className="text-caption text-ink-light">&bull;</span>
            <span className="text-caption text-ink-light">
              {formatDate(post.created_at)}
            </span>
          </div>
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
