## Parent

Epic 2 — Admin Content & User Management (docs/epics.md#L164-L183)

## What to build

Build the admin interface foundation. Create the admin layout with sidebar navigation (Posts, Users links) that highlights the active section. On mobile, the sidebar collapses into a hamburger menu. Create `EnsureUserIsAdmin` middleware that checks `role === admin` and returns 403 for non-admin users. Apply the middleware to all `GET/POST/PUT/PATCH/DELETE /api/admin/*` routes. Viewer-role users can access the admin layout but see read-only content. Admin layout is a Next.js Route Group layout with auth check redirecting unauthenticated users to `/login`.

## Acceptance criteria

- [ ] Admin layout renders with persistent sidebar navigation (Posts, Users) on desktop
- [ ] Sidebar collapses to hamburger menu on mobile (<768px)
- [ ] Active sidebar item is visually highlighted
- [ ] `EnsureUserIsAdmin` middleware returns 403 for viewers on write operations
- [ ] Viewer-role users see read-only admin view
- [ ] Unauthenticated users are redirected to `/login`

## Blocked by

- stories/2-1-user-authentication.md (auth must exist before admin can be protected)
