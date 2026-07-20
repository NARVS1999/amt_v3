import { Stamp } from "@/components/ui/stamp"
import {
  Card,
  CardContent,
} from "@/components/ui/card"

const posts = [
  {
    title: "The Art of Building Simple Things That Last a Lifetime",
    excerpt: "In an age of relentless complexity, the most enduring creations share a common thread: they do one thing well. The Japanese principle of shibui — the aesthetic of simple, subtle, and unobtrusive beauty — offers a timeless lesson for builders.",
    date: "Jul 20, 2026",
    category: "Featured",
  },
  {
    title: "Why Less Code Means Fewer Bugs",
    excerpt: "Every line of code is a liability. It must be written, tested, documented, and maintained. The simplest code that solves the problem is not just elegant — it is the most reliable.",
    date: "Jul 19, 2026",
    category: "Engineering",
  },
  {
    title: "The Woodblock Tradition in Modern Design",
    excerpt: "The ukiyo-e woodblock printers of Edo-era Japan understood something about constraints that modern designers are only rediscovering: limitation breeds creativity.",
    date: "Jul 18, 2026",
    category: "Design",
  },
  {
    title: "Typography as Infrastructure",
    excerpt: "Good typography is invisible. Bad typography is everywhere. The choice of typeface, the rhythm of the line, the breathing room between paragraphs — these are not decoration but infrastructure.",
    date: "Jul 17, 2026",
    category: "Typography",
  },
  {
    title: "On Digital Editing and the Pursuit of Clarity",
    excerpt: "Writing is rewriting. The first draft is just the beginning. Every round of editing should remove something, not add it. Clarity is achieved through subtraction.",
    date: "Jul 16, 2026",
    category: "Writing",
  },
]

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8">
      {/* Hero section: 7/5 split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 editorial-gap:py-16">
        <div className="lg:col-span-7">
          <Stamp className="mb-4">Lead Story</Stamp>
          <h1 className="text-display-lg text-ink mb-4">
            The Art of Building Simple Things That Last a Lifetime
          </h1>
          <p className="text-body-lg text-ink-light mb-6">
            In an age of relentless complexity, the most enduring creations
            share a common thread: they do one thing well. The Japanese
            principle of shibui offers a timeless lesson for builders.
          </p>
          <p className="text-caption text-ink-light">
            Vol. 26 &nbsp;&#8226;&nbsp; Jul 20, 2026
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="aspect-[4/3] bg-paper-dark border border-rule-light flex items-center justify-center">
            <p className="text-caption text-ink-light">Featured Image</p>
          </div>
        </div>
      </section>

      {/* Recent Dispatches */}
      <section className="border-t-2 border-rule py-12 editorial-gap:py-16">
        <h2 className="text-display-md text-ink mb-8">Latest Dispatches</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(1).map((post) => (
            <Card key={post.title}>
              <div className="aspect-[16/9] bg-paper-dark border-b border-rule-light overflow-hidden">
                <div className="w-full h-full flex items-center justify-center transition-transform duration-500 hover:scale-105">
                  <p className="text-caption text-ink-light">Image</p>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-caption text-vermillion mb-2">{post.category}</p>
                <h3 className="text-display-sm text-ink mb-2 transition-colors duration-200 group-hover:text-vermillion">
                  {post.title}
                </h3>
                <p className="text-body-md text-ink-light mb-3">
                  {post.excerpt}
                </p>
                <p className="text-caption text-ink-light">{post.date}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
