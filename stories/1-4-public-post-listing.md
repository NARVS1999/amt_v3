## Parent

Epic 1 — Public Content Discovery (docs/epics.md#L146-L163)

## What to build

Build the public landing page (`/`) that displays a paginated list of published posts. Fetch posts via `GET /api/posts` using a React Server Component (RSC). Render each post as a Card component showing title, publication date, and a 150-character excerpt. Implement client-side pagination (Previous/Next with page numbers) using pagination meta from the API. Handle loading state with a skeleton, empty state ("No dispatches yet"), and error state. Each card is clickable and links to `/posts/[slug]`. Use ISR with 60-second revalidation.

## Acceptance criteria

- [ ] Landing page renders paginated post cards (10 per page, newest first)
- [ ] Each card shows title, date, and excerpt (150 chars), and is clickable
- [ ] Pagination controls work (Previous, Next, page numbers) with disabled state at boundaries
- [ ] Loading/empty/error states are handled gracefully
- [ ] ISR with 60s revalidation is configured
- [ ] Design matches retro newspaper aesthetic (cards, typography, spacing)

## References

- **Epics**: UX-DR14 (post card interactions), UX-DR19 (pagination), FR-1 (landing page), NFR-1 (responsive)
- **PRD**: FR-1 (display published posts list), FR-3 (responsive design), FR-14 (theme toggle)
- **DESIGN.md**: Layout (12-column grid, 3-column post grid), Cards (1px rule-light border, hover:shadow-md, image hover:scale-105, title vermillion on hover), Spacing (editorial-gap 48px, gutter 24px), Pagination (ink bg + paper text for active, opacity 40 for disabled)
- **EXPERIENCE.md**: Post card behavior (click anywhere navigates, image hover:scale-105 0.5s), Pagination component (Previous/Next with page numbers, disabled state), Responsive (3-col desktop, 2-col tablet, 1-col mobile), Empty state ("No dispatches yet")
- **ARCHITECTURE.md**: AD-4 (GET /api/posts endpoint), AD-7 (RSC for public pages), AD-10 (ISR 60s revalidation)

## Blocked by

- stories/1-2-backend-post-api.md (Post API endpoints)
- stories/1-3-design-system-components.md (Card, Button, Pagination components)
