## Parent

Epic 2 — Admin Content & User Management (`docs/epics.md#L164-L185`)

## What to build

Build the admin post dashboard page at `/admin/posts` — the main hub for post management. Fetch all posts (draft and published) via `GET /api/admin/posts` using client-side fetch. Display as a newspaper-styled table with columns: title, status badge (vermillion "Published" or paper-dark "Draft"), creation date, and action buttons (Edit, Publish/Unpublish, Delete). Stats cards at the top show total posts, published count, and draft count.

On mobile, the table transforms into a card-stack layout with labeled fields. Pagination shows 20 posts per page with Previous/Next navigation. Empty state: "No dispatches yet. Create your first post to begin publishing." with a "New Post" button.

On the backend, create `GET /api/admin/posts` endpoint that returns all posts (draft + published) ordered by created_at DESC, paginated 20 per page. This endpoint requires authentication. The response includes post data with computed fields (formatted date, excerpt).

## Acceptance criteria

- [ ] `/admin/posts` page renders stats cards (total, published, draft counts)
- [ ] Post table shows all posts with title, status badge, creation date, action buttons
- [ ] Status badge shows "Published" in vermillion or "Draft" in paper-dark with ink-light text
- [ ] Table is paginated (20 per page) with Previous/Next navigation
- [ ] Table transforms to card-stack layout on mobile
- [ ] Empty state shows "No dispatches yet. Create your first post to begin publishing." with "New Post" button
- [ ] "New Post" button (vermillion) navigates to `/admin/posts/create`
- [ ] Action buttons: "Edit" → `/admin/posts/{id}/edit`, "Delete" → triggers confirmation modal, "Publish" or "Unpublish" → toggles status
- [ ] Viewer role users see the table in read-only mode (no action buttons)
- [ ] `GET /api/admin/posts` returns all posts paginated (20/page), newest first, with auth required
- [ ] All design uses CSS custom properties for dark/light mode compatibility

## Blocked by

- 04-admin-foundation.md (issues/04-admin-foundation.md)
