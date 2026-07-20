## Parent

Epic 1 — Public Content Discovery (docs/epics.md#L146-L163)

## What to build

Build the public post detail page at `/posts/[slug]`. Fetch post data via `GET /api/posts/{slug}` using RSC. Display the full post: title, publication date, featured image (if present), and body rendered as HTML. Handle 404 for draft posts and non-existent slugs with a proper not-found page. Include responsive image handling via Next.js `<Image>`. Use ISR with 60-second revalidation. Add breadcrumb link back to the landing page. First paragraph body content should have a vermillion drop cap.

## Acceptance criteria

- [ ] `/posts/[slug]` displays full post content: title, date, featured image, HTML body
- [ ] Draft and non-existent slugs return a 404 page with "This dispatch has not been published."
- [ ] Featured images use Next.js `<Image>` with optimization (WebP/AVIF, max 1200px width)
- [ ] ISR with 60s revalidation configured
- [ ] Breadcrumb link back to landing page exists
- [ ] First paragraph body has a vermillion drop cap
- [ ] Page is responsive and follows retro newspaper aesthetic
- [ ] Page uses max-w-4xl centered single-column layout per DESIGN.md

## References

- **Epics**: FR-2 (post detail), UX-DR17 (rich text rendering)
- **PRD**: FR-2 (display individual post — title, date, featured image, full body as HTML)
- **DESIGN.md**: Typography (display-md for title, body-lg/body-md for content), Layout (max-w-4xl centered, single column), Shapes (2-4px radius)
- **EXPERIENCE.md**: Post detail page (title in large Playfair Display, drop cap on first paragraph), Responsive (single column, max-w-4xl centered), 404 state ("This dispatch has not been published" with link back)
- **ARCHITECTURE.md**: AD-4 (GET /api/posts/{slug} endpoint), AD-7 (RSC for public pages), AD-10 (ISR 60s, Image optimization)

## Blocked by

- stories/1-2-backend-post-api.md (Post API endpoints)
- stories/1-3-design-system-components.md (Card, typography, layout)
