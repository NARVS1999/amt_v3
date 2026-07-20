## Parent

Epic 1 — Public Content Discovery (`docs/epics.md#L146-L163`)

## What to build

Build the public post detail page at `/posts/[slug]` using a React Server Component (RSC). Fetch post data via `GET /api/posts/{slug}`. Render the full post content: title (Playfair Display), publication date (YYYY-MM-DD), featured image (if present, using Next.js `<Image>` with optimization — WebP/AVIF, max 1200px width), and body rendered as sanitized HTML. Add a vermillion drop cap on the first paragraph of the body content. Include a breadcrumb link back to the landing page. The page uses a centered single-column layout with `max-w-4xl`.

Handle the error case: draft posts and non-existent slugs return a proper 404 page with the message "This dispatch has not been published." and a link back to the landing page. Use ISR with 60-second revalidation. The post detail page is fully responsive and respects the retro newspaper design system.

## Acceptance criteria

- [ ] `/posts/[slug]` displays full post content: title, publication date, featured image (if present), body as HTML
- [ ] Draft posts and non-existent slugs return HTTP 404 with "This dispatch has not been published." and link back to `/`
- [ ] Featured images use Next.js `<Image>` with optimization (WebP/AVIF, max 1200px width)
- [ ] First paragraph of body content has a vermillion drop cap
- [ ] Breadcrumb link back to landing page exists (e.g., "← Back to Dispatches")
- [ ] ISR with 60-second revalidation configured
- [ ] Page uses centered single-column layout with `max-w-4xl`
- [ ] Page is responsive (mobile/tablet/desktop) and follows retro newspaper typography and spacing
- [ ] All content references CSS custom properties for dark/light mode

## Blocked by

None — Backend Post API (stories/1-2-backend-post-api.md) and Design System Components (stories/1-3-design-system-components.md) are complete.
