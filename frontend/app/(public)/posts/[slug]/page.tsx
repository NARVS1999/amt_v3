import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { fetchPost, getStorageUrl, NotFoundError } from "@/lib/api"
import { Stamp } from "@/components/ui/stamp"

function readingTime(body: string): string {
  const wordsPerMinute = 200
  const text = body.replace(/<[^>]*>/g, "")
  const wordCount = text.split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(wordCount / wordsPerMinute))
  return `${minutes} min read`
}

function formatDateFull(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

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

  const imageUrl = getStorageUrl(post.featured_image)
  const readTime = readingTime(post.body)

  return (
    <article className="mx-auto max-w-4xl px-4 sm:px-8 py-12 editorial-gap:py-16">
      <nav className="mb-8">
        <Link
          href="/"
          className="text-label-caps text-ink-light hover:text-vermillion no-underline transition-colors"
        >
          &larr; BACK TO DISPATCHES
        </Link>
      </nav>

      <header className="mb-10">
        <div className="flex items-center gap-3 mb-4">
          <Stamp className="mb-0">Dispatch</Stamp>
          <span className="text-caption text-ink-light">
            {formatDateFull(post.created_at)}
          </span>
          <span className="text-vermillion">&#9670;</span>
          <span className="text-caption text-ink-light">{readTime}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black leading-tight text-ink mb-6">
          {post.title}
        </h1>
      </header>

      {imageUrl && (
        <figure className="mb-8 border border-rule">
          <div className="relative w-full h-64 sm:h-80 lg:h-96">
            <Image
              src={imageUrl}
              alt={post.title}
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
              priority
            />
          </div>
          <figcaption className="bg-paper-dark px-4 py-2 text-caption text-ink-light border-t border-rule-light">
            &#9650; {post.title}
          </figcaption>
        </figure>
      )}

      <div
        className="post-body text-body-lg text-ink leading-relaxed"
        dangerouslySetInnerHTML={{ __html: post.body }}
      />

      <div className="mt-12 pt-6 border-t-2 border-rule">
        <div className="flex items-center justify-between text-caption text-ink-light">
          <span>Published in SimpleCMS Gazette</span>
          <Link href="/" className="text-ink-light hover:text-vermillion transition-colors font-semibold no-underline">
            &larr; ALL DISPATCHES
          </Link>
        </div>
      </div>
    </article>
  )
}
