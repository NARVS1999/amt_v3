## Parent

Epic 2 — Admin Content & User Management (docs/epics.md#L164-L183)

## What to build

Build the admin post dashboard page (`/admin/posts`) and its supporting API endpoints. Create `AdminPostController` with `index` (all posts, draft + published, 20 per page, newest first) and `show` (single post for editing). Build the dashboard page as a client component that lists all posts in a newspaper-styled table (title, status badge, created date, action buttons: Edit, Delete, Publish/Unpublish). Status badges use green for "published" and yellow for "draft". Table uses card-stack view on mobile. Include loading, empty, and error states.

## Acceptance criteria

- [ ] `GET /api/admin/posts` returns all posts (draft + published), paginated at 20 per page, newest first
- [ ] `GET /api/admin/posts/{id}` returns a single post for editing
- [ ] Admin dashboard page renders post table with title, status badge, date, and action buttons
- [ ] Status badges: green for "published", yellow for "draft"
- [ ] Table uses card-stack layout on mobile (<768px)
- [ ] Viewers see read-only table (no action buttons or disabled)
- [ ] Loading, empty, and error states are handled

## Blocked by

- stories/2-2-admin-foundation.md (admin layout + RBAC middleware)
- stories/1-2-backend-post-api.md (Post model must exist)
