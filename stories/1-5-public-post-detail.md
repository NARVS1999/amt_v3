## Parent

Epic 1 — Public Content Discovery (docs/epics.md#L146-L163)

## What to build

Build the public post detail page at `/posts/[slug]`. Fetch post data via `GET /api/posts/{slug}` using RSC. Display the full post: title, publication date, featured image (if present), and body rendered as HTML. Handle 404 for draft posts and non-existent slugs with a proper not-found page. Include responsive image handling via Next.js `<Image>`. Use ISR with 60-second revalidation. Add breadcrumb navigation back to the landing page.

## Acceptance criteria

- [ ] `/posts/[slug]` displays full post content: title, date, featured image, HTML body
- [ ] Draft and non-existent slugs return a 404 page
- [ ] Featured images use Next.js `<Image>` with optimization
- [ ] ISR with 60s revalidation configured
- [ ] Breadcrumb link back to landing page exists
- [ ] Page is responsive and follows retro newspaper aesthetic

## Blocked by

- stories/1-2-backend-post-api.md (Post API endpoints)
- stories/1-3-design-system-components.md (Card, typography, layout)
