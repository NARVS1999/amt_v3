## Parent

Epic 1 — Public Content Discovery (docs/epics.md#L146-L163)

## What to build

Build the public landing page (`/`) that displays a paginated list of published posts. Fetch posts via `GET /api/posts` using a React Server Component (RSC). Render each post as a Card component showing title, publication date, and a 150-character excerpt. Implement client-side pagination (Previous/Next with page numbers) using pagination meta from the API. Handle loading state with a skeleton, empty state ("No dispatches yet"), and error state. Each card is clickable and links to `/posts/[slug]`. Use ISR with 60-second revalidation.

## Acceptance criteria

- [ ] Landing page renders paginated post cards (10 per page, newest first)
- [ ] Each card shows title, date, and excerpt (150 chars), and is clickable
- [ ] Pagination controls work (Previous, Next, page numbers)
- [ ] Loading/empty/error states are handled gracefully
- [ ] ISR with 60s revalidation is configured
- [ ] Design matches retro newspaper aesthetic (cards, typography, spacing)

## Blocked by

- stories/1-2-backend-post-api.md (Post API endpoints)
- stories/1-3-design-system-components.md (Card, Button, Pagination components)
