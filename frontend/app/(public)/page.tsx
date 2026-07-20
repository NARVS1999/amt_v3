import Link from "next/link"
import { fetchPosts } from "@/lib/api"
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

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8">
      {currentPage === 1 && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 editorial-gap:py-16">
          <div className="lg:col-span-7">
            <Stamp className="mb-4">Lead Story</Stamp>
            <Link href={`/posts/${firstPost.slug}`} className="group block">
              <h1 className="text-display-lg text-ink mb-4 transition-colors duration-200 group-hover:text-vermillion">
                {firstPost.title}
              </h1>
            </Link>
            <p className="text-body-lg text-ink-light mb-6">
              {firstPost.body.length > 300
                ? firstPost.body.slice(0, 300) + "..."
                : firstPost.body}
            </p>
            <p className="text-caption text-ink-light">
              {new Date(firstPost.created_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
          <div className="lg:col-span-5">
            <Link href={`/posts/${firstPost.slug}`} className="group block">
              <div className="aspect-[4/3] bg-paper-dark border border-rule-light flex items-center justify-center overflow-hidden">
                <p className="text-caption text-ink-light transition-transform duration-500 group-hover:scale-105">
                  {firstPost.featured_image ? "Featured Image" : "Hero Image"}
                </p>
              </div>
            </Link>
          </div>
        </section>
      )}

      <section className={`border-t-2 border-rule py-12 editorial-gap:py-16 ${currentPage === 1 ? "" : "pt-0"}`}>
        <h2 className="text-display-md text-ink mb-8">
          {currentPage === 1 ? "Latest Dispatches" : `Page ${currentPage}`}
        </h2>

        {remainingPosts.length > 0 || currentPage > 1 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {(currentPage === 1 ? remainingPosts : result.data).map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : null}

        {meta.last_page > 1 && (
          <div className="mt-12">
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
        )}
      </section>
    </div>
  )
}
