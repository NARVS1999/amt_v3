## Parent

Epic 1 — Public Content Discovery (`docs/epics.md#L146-L163`)

## What to build

Build the public landing page at `/` that displays a paginated list of published posts using a React Server Component (RSC). Fetch posts via `GET /api/posts`, render each post as a Card component with title, publication date (YYYY-MM-DD), and 150-character excerpt (word-boundary truncated). Implement client-side pagination with Previous/Next buttons and page numbers, using pagination metadata from the API. Connect the landing page to the existing public layout shell (header with masthead, theme toggle, login link; footer with seigaiha pattern, hanko seal, vermillion bookend bars).

Handle three states: loading (skeleton), empty ("No dispatches yet. Create your first post to begin publishing."), and error (graceful fallback). Use ISR with 60-second revalidation. Each post card is clickable and links to `/posts/[slug]`. The layout follows the 12-column editorial grid: 3-column post grid on desktop, 2 on tablet, 1 on mobile.

## Acceptance criteria

- [ ] Landing page renders at `/` with paginated post cards (10 per page, newest first)
- [ ] Each card displays title, publication date (YYYY-MM-DD), and 150-character excerpt (word-boundary truncated)
- [ ] Cards use the existing Card component with hover effects (image zoom, title turns vermillion)
- [ ] Clicking anywhere on a card navigates to `/posts/[slug]`
- [ ] Pagination controls (Previous, Next, page numbers) work correctly with disabled state at boundaries
- [ ] Loading state shows a skeleton layout
- [ ] Empty state shows "No dispatches yet. Create your first post to begin publishing."
- [ ] Error state shows a graceful fallback message
- [ ] ISR with 60-second revalidation is configured on the page
- [ ] Layout is responsive: 3-column grid on desktop (≥1024px), 2-column on tablet (768-1023px), 1-column on mobile (<768px)
- [ ] All content references CSS custom properties for dark/light mode compatibility

## Blocked by

None — Backend Post API (stories/1-2-backend-post-api.md) and Design System Components (stories/1-3-design-system-components.md) are complete.
