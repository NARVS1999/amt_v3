## What to build

Create the individual post detail page at `/posts/{slug}`. When a visitor clicks a post card on the landing page, they navigate to the full post view. The page displays the title, publication date, featured image (if present), and full body content.

This slice cuts through:
- Backend: verify `GET /api/posts/{slug}` returns full post data, 404 for drafts/non-existent
- Frontend: `app/(public)/posts/[slug]/page.tsx` fetches post by slug, renders content with proper typography
- Tests: post detail shows correct content, 404 for drafts, correct response shape

## Acceptance criteria

- [ ] Navigating to `/posts/{slug}` displays the full post content
- [ ] Page shows: title (display-md), publication date (caption), featured image (full width, max 1200px), and body content
- [ ] Body content renders as HTML (paragraphs, headings, lists, links)
- [ ] First paragraph of body content has a vermillion drop cap
- [ ] Featured image is displayed above the post content if present
- [ ] Navigating to a draft post slug returns 404 page with "This dispatch has not been published." and link back to landing page
- [ ] Navigating to a non-existent slug returns 404
- [ ] Page uses `max-w-4xl` centered single-column layout per DESIGN.md
- [ ] Backend: `GET /api/posts/{slug}` returns 404 for draft posts (verified in existing test)

## Blocked by

Issue #01 — Public Post Listing (need post cards to navigate from)
