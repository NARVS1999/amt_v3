## What to build

Wire the public landing page to the real backend API. Replace hardcoded demo posts with fetched data from `GET /api/posts`. Create the `post-card` reusable component. Implement proper pagination with Previous/Next and page numbers, including disabled state at boundaries. Hero section shows the latest published post with full-width image placeholder, title, and excerpt.

This slice cuts through:
- Backend: verify `GET /api/posts` is correct (paginated, newest first, published only, 10 per page)
- Frontend: `components/post-card.tsx`, landing page data fetching in RSC, pagination wired to real response metadata
- Tests: API response shape, landing page renders posts, pagination controls work

## Acceptance criteria

- [ ] Landing page fetches real posts from `/api/posts` via server component fetch
- [ ] Each post preview shows title, publication date (YYYY-MM-DD), 150-char excerpt truncated at word boundary
- [ ] Pagination displays page numbers, Previous/Next, with disabled state (opacity 40) at boundaries
- [ ] Active page has ink background with paper text
- [ ] Hero section shows the latest post with a Stamp "Lead Story" badge
- [ ] Post cards have hover effects: title turns vermillion, image scales to 105%
- [ ] Post card is clickable anywhere (navigates to `/posts/{slug}`)
- [ ] Backend: index returns published posts only, newest first, 10 per page, correct JSON structure
- [ ] Backend: draft posts are excluded from the list

## Blocked by

None — API scaffolding exists (story 1-2), design system components are done (story 1-3)
