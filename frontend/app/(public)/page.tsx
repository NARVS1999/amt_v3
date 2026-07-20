import Link from "next/link"
import Image from "next/image"
import { fetchPosts, getStorageUrl } from "@/lib/api"
import { PostCard } from "@/components/post-card"
import { Stamp } from "@/components/ui/stamp"
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "@/components/ui/pagination"
import type { PaginationMeta } from "@/lib/api"

function readingTime(body: string): string {
  const wordsPerMinute = 200
  const text = body.replace(/<[^>]*>/g, "")
  const wordCount = text.split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(wordCount / wordsPerMinute))
  return `${minutes} min read`
}

function formatDateFull(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

function buildPageUrl(page: number): string {
  return page === 1 ? "/" : `/?page=${page}`
}

function getPageNumbers(meta: PaginationMeta): (number | "ellipsis")[] {
  const pages: (number | "ellipsis")[] = []
  const { current_page, last_page } = meta

  if (last_page <= 7) {
    for (let i = 1; i <= last_page; i++) pages.push(i)
    return pages
  }

  pages.push(1)

  if (current_page > 3) {
    pages.push("ellipsis")
  }

  const start = Math.max(2, current_page - 1)
  const end = Math.min(last_page - 1, current_page + 1)

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  if (current_page < last_page - 2) {
    pages.push("ellipsis")
  }

  pages.push(last_page)

  return pages
}

interface HomeProps {
  searchParams: Promise<{ page?: string }>
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams
  const currentPage = Number(params.page) || 1
  const result = await fetchPosts(currentPage)

  if (result.data.length === 0) {
    return (
      <div className="mx-auto max-w-6xl px-4 sm:px-8 py-24 text-center">
        <h2 className="text-display-md text-ink mb-4">No dispatches yet</h2>
        <p className="text-body-lg text-ink-light">
          Check back later for new content.
        </p>
      </div>
    )
  }

  const firstPost = result.data[0]
  const remainingPosts = result.data.slice(1)
  const meta = result.meta
  const pageNumbers = getPageNumbers(meta)
  const leadReadingTime = readingTime(firstPost.body)
  const leadImageUrl = getStorageUrl(firstPost.featured_image)

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8">
      {currentPage === 1 && (
        <section className="border-b-2 border-rule py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Stamp className="mb-0">Lead Story</Stamp>
                  <span className="text-caption text-ink-light">Breaking</span>
                </div>
                <Link href={`/posts/${firstPost.slug}`} className="group block">
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-black leading-tight text-ink mb-4 transition-colors group-hover:text-vermillion">
                    {firstPost.title}
                  </h1>
                </Link>
                <p className="text-body-md text-ink-light mb-4 leading-relaxed">
                  {firstPost.body.length > 300
                    ? firstPost.body.replace(/<[^>]*>/g, "").slice(0, 300) + "..."
                    : firstPost.body.replace(/<[^>]*>/g, "")}
                </p>
              </div>
              <div className="flex items-center gap-3 text-caption text-ink-light">
                <time>{formatDateFull(firstPost.created_at)}</time>
                <span className="text-vermillion">&#9670;</span>
                <span>{leadReadingTime}</span>
              </div>
            </div>
            <div className="lg:col-span-5">
              <Link href={`/posts/${firstPost.slug}`} className="group block">
                <figure className="border border-rule">
                  {leadImageUrl ? (
                    <div className="relative w-full h-48 sm:h-56 lg:h-full">
                      <Image
                        src={leadImageUrl}
                        alt={firstPost.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-48 sm:h-56 lg:h-full bg-paper-dark flex items-center justify-center">
                      <p className="text-caption text-ink-light">No Image</p>
                    </div>
                  )}
                  <figcaption className="bg-paper-dark px-3 py-1.5 text-caption text-ink-light border-t border-rule-light">
                    &#9650; {firstPost.title}
                  </figcaption>
                </figure>
              </Link>
            </div>
          </div>
        </section>
      )}

      <div className="flex items-center gap-4 py-2">
        <div className="flex-1 h-px bg-rule-light" />
        <span className="text-vermillion text-xs">&#10086;</span>
        <span className="text-label-caps text-ink-light">Recent Dispatches</span>
        <span className="text-vermillion text-xs">&#10086;</span>
        <div className="flex-1 h-px bg-rule-light" />
      </div>

      <section className="py-6 sm:py-8">
        {remainingPosts.length > 0 || currentPage > 1 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(currentPage === 1 ? remainingPosts : result.data).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : null}

        {meta.last_page > 1 && (
          <>
            <div className="seigaiha h-8 border-y border-rule-light my-8" />
            <div className="mt-8">
              <Pagination>
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious
                      href={buildPageUrl(currentPage - 1)}
                      disabled={currentPage <= 1}
                    />
                  </PaginationItem>

                  {pageNumbers.map((page, idx) =>
                    page === "ellipsis" ? (
                      <PaginationItem key={`ellipsis-${idx}`}>
                        <PaginationEllipsis />
                      </PaginationItem>
                    ) : (
                      <PaginationItem key={page}>
                        <PaginationLink
                          href={buildPageUrl(page)}
                          isActive={page === currentPage}
                        >
                          {page}
                        </PaginationLink>
                      </PaginationItem>
                    )
                  )}

                  <PaginationItem>
                    <PaginationNext
                      href={buildPageUrl(currentPage + 1)}
                      disabled={currentPage >= meta.last_page}
                    />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </>
        )}
      </section>
    </div>
  )
}
