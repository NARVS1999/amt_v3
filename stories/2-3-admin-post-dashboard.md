## Parent

Epic 2 — Admin Content & User Management (docs/epics.md#L164-L183)

## What to build

Build the admin post dashboard page (`/admin/posts`) and its supporting API endpoints. Create `AdminPostController` with `index` (all posts, draft + published, 20 per page, newest first) and `show` (single post for editing). Build the dashboard page as a client component that lists all posts in a newspaper-styled table (title, status badge, created date, action buttons: Edit, Delete, Publish/Unpublish). Status badges use vermillion for "published" and paper-dark/ink-light for "draft" per DESIGN.md. Table uses card-stack view on mobile (rows become labeled fields in a stacked layout). Include stats cards at top (Total Posts, Published, Drafts). Include loading, empty, and error states.

Empty state: "No dispatches yet. Create your first post to begin publishing." with "New Post" button.
Published posts show "Unpublish" action; draft posts show "Publish" action.
Post table rows have hover state (paper-dark background).

## Acceptance criteria

- [ ] `GET /api/admin/posts` returns all posts (draft + published), paginated at 20 per page, newest first
- [ ] `GET /api/admin/posts/{id}` returns a single post for editing
- [ ] Admin dashboard page renders post table with title, status badge, date, and action buttons
- [ ] Status badges: vermillion fill for "published", paper-dark+ink-light for "draft" per DESIGN.md
- [ ] Table uses card-stack layout on mobile (<768px)
- [ ] Viewers see read-only table (no action buttons or disabled)
- [ ] Loading, empty, and error states are handled
- [ ] Stats cards at top show counts: Total, Published, Drafts
- [ ] Post table rows have hover effect (paper-dark background)
- [ ] Empty state text and "New Post" CTA button

## References

- **Epics**: FR-8 (admin post list), UX-DR8 (badge variants), UX-DR9 (table newspaper-styled, mobile card view)
- **PRD**: FR-8 (list all posts with title, status, date, actions), FR-3 (table collapses to card stack on mobile)
- **DESIGN.md**: Badges (published=vermillion fill, draft=paper-dark+ink-light+rule-light border), Table (full width, serif body, header=paper-dark+2px rule bottom, rows=1px rule-light dividers, mobile=card stacks)
- **EXPERIENCE.md**: Post table (rows hover paper-dark, action buttons inline), Empty state ("No dispatches yet"), Stats cards, "Latest Dispatches" heading
- **ARCHITECTURE.md**: AD-4 (GET /api/admin/posts, GET /api/admin/posts/{id}), AD-7 (CSR for admin pages)

## Blocked by

- stories/2-2-admin-foundation.md (admin layout + RBAC middleware)
- stories/1-2-backend-post-api.md (Post model must exist)
