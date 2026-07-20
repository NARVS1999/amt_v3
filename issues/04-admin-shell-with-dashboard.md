## What to build

Create the admin layout shell with sidebar navigation and the post dashboard page. The admin layout wraps all `/admin/*` routes with a sidebar + header pattern. The dashboard at `/admin/posts` displays all posts (draft + published) in a newspaper-styled table with stats cards.

This slice merges the original 2-2 (admin foundation) and 2-3 (admin post dashboard) stories into one vertical slice because the layout and the dashboard are tightly coupled — the dashboard is the first page rendered inside the layout.

This slice cuts through:
- Backend: `GET /api/admin/posts` returns all posts with pagination, admin role middleware
- Frontend: `admin/layout.tsx` with 192px sidebar, header with logout + theme toggle, `admin/posts/page.tsx` with stats cards + post table
- Backend: `EnsureUserIsAdmin` middleware for write operations
- Tests: admin sees all posts, viewer sees read-only, unauthenticated redirected

## Acceptance criteria

- [ ] Admin layout has a left sidebar (192px fixed on lg+) with navigation: Posts, Users, View Site
- [ ] Active sidebar item has paper-dark background and vermillion text; inactive items are ink-light with hover to paper-dark
- [ ] Sidebar has 1px rule-light borders between items
- [ ] Header inside admin has logo, "Editor Dashboard" subtitle, theme toggle, logout button
- [ ] Sidebar collapses to hamburger menu on mobile (<768px)
- [ ] `/admin/posts` shows stats cards at top: Total Posts, Published, Drafts (counts from API)
- [ ] Post table displays: title, status badge, creation date, action buttons (Edit, Delete, Publish/Unpublish)
- [ ] Status badge shows "Published" (vermillion) or "Draft" (paper-dark, ink-light, rule-light border)
- [ ] Published posts show "Unpublish" action; draft posts show "Publish" action
- [ ] Table is paginated (20 per page)
- [ ] Mobile: table transforms into card stack with labeled fields
- [ ] Viewer role can see the post list but action buttons are hidden/disabled
- [ ] Unauthenticated users are redirected to `/login`
- [ ] Page microcopy: "Editor Dashboard" subtitle, "Latest Dispatches" table heading
- [ ] Backend: `GET /api/admin/posts` requires authentication, returns all posts (draft + published)
- [ ] Backend: viewer role can GET but not modify
- [ ] Empty state: "No dispatches yet. Create your first post to begin publishing." with "New Post" button

## Blocked by

Issue #03 — Auth Foundation (admin requires authentication)
