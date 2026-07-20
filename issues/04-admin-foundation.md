## Parent

Epic 2 — Admin Content & User Management (`docs/epics.md#L164-L185`)

## What to build

Build the admin layout foundation: the authenticated interface shell that wraps all admin pages. Create the admin layout with a top header (logo, theme toggle, logout button) and a left sidebar (192px fixed on `lg+`) with navigation links: "Posts" (active state), "Users" (admin only), "View Site" (opens public site in new tab). The sidebar collapses to a hamburger menu on mobile (<768px).

On the backend, create the `EnsureUserIsAdmin` middleware that checks role on admin write operations. Configure route protection: all `/api/admin/*` routes require authentication; write operations (POST, PUT, DELETE, PATCH) require `role: admin`. Viewer-role users get HTTP 403 on write actions and can only access the post list in read-only mode.

The admin layout is the shared shell for all remaining Epic 2 slices. Active navigation item uses paper-dark background and vermillion text. Inactive items use ink-light with hover to paper-dark. Sidebar items show a 1px rule-light divider between them.

## Acceptance criteria

- [ ] Admin layout renders with header (logo, theme toggle, logout) and sidebar (Posts, Users, View Site)
- [ ] Sidebar is 192px fixed on desktop (≥1024px), collapses to hamburger menu on mobile (<768px)
- [ ] Active sidebar item has paper-dark background, vermillion text; inactive items are ink-light with hover
- [ ] "Users" link is only visible to admin role users
- [ ] "View Site" opens `/` in a new tab
- [ ] Logout button in header destroys session and redirects to `/login`
- [ ] `EnsureUserIsAdmin` middleware exists and rejects non-admin users with HTTP 403 on write operations
- [ ] All `/api/admin/*` routes require authentication (unauthenticated → redirect to `/login`)
- [ ] Viewer role users can access admin pages in read-only mode (view post list only)
- [ ] Admin layout is responsive and uses design system tokens for dark/light mode

## Blocked by

- 03-user-authentication.md (issues/03-user-authentication.md)
