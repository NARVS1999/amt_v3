import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { fetchPost, NotFoundError } from "@/lib/api"

interface PostPageProps {
  params: Promise<{ slug: string }>
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params

  let post
  try {
    post = await fetchPost(slug)
  } catch (error) {
    if (error instanceof NotFoundError) {
      notFound()
    }
    throw error
  }

  const imageUrl = post.featured_image
    ? `${process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, "")}/storage/${post.featured_image}`
    : null

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-8 py-12 editorial-gap:py-16">
      <nav className="mb-8">
        <Link
          href="/"
          className="font-ui text-label-caps text-ink-light hover:text-vermillion no-underline transition-colors"
        >
          &larr; Back to Dispatches
        </Link>
      </nav>

      <header className="mb-10">
        <h1 className="text-display-md text-ink mb-4">
          {post.title}
        </h1>
        <p className="font-ui text-caption text-ink-light">
          {new Date(post.created_at).toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      </header>

      {imageUrl && (
        <div className="relative w-full aspect-[16/9] mb-10 overflow-hidden border border-rule-light rounded-sm">
          <Image
            src={imageUrl}
            alt={post.title}
            fill
            sizes="(max-width: 896px) 100vw, 896px"
            className="object-cover"
            priority
          />
        </div>
      )}

      <div
        className="post-body text-body-lg text-ink leading-relaxed"
        dangerouslySetInnerHTML={{ __html: post.body }}
      />
    </article>
  )
}
