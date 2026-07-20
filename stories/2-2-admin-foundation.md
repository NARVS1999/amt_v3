## Parent

Epic 2 — Admin Content & User Management (docs/epics.md#L164-L183)

## What to build

Build the admin interface foundation. Create the admin layout with sidebar navigation (Posts, Users links) that highlights the active section. On mobile, the sidebar collapses into a hamburger menu. Create `EnsureUserIsAdmin` middleware that checks `role === admin` and returns 403 for non-admin users. Apply the middleware to all write-operation admin routes. Viewer-role users can access the admin layout but see read-only content. Admin layout is a Next.js Route Group layout with auth check redirecting unauthenticated users to `/login`.

Header inside admin has: logo, "Editor Dashboard" subtitle, theme toggle, logout button.
Sidebar items use newspaper terminology: "View Site" instead of "Visit Frontend".
Active sidebar item: paper-dark background, vermillion text. Inactive: ink-light, hover to paper-dark.
1px rule-light borders between sidebar items.
Sidebar 192px fixed on lg+.

## Acceptance criteria

- [ ] Admin layout renders with persistent sidebar navigation (Posts, Users, View Site) on desktop
- [ ] Sidebar collapses to hamburger menu on mobile (<768px)
- [ ] Active sidebar item: paper-dark bg, vermillion text; inactive: ink-light, hover paper-dark
- [ ] Sidebar items separated by 1px rule-light borders
- [ ] Admin header shows logo, "Editor Dashboard" subtitle, theme toggle, logout button
- [ ] `EnsureUserIsAdmin` middleware returns 403 for viewers on write operations
- [ ] Viewer-role users see read-only admin view (no create/edit/delete buttons)
- [ ] Unauthenticated users are redirected to `/login`
- [ ] Logout button destroys session and redirects to `/login`

## References

- **Epics**: FR-8 (admin post list), UX-DR15 (admin sidebar navigation, active state, mobile hamburger)
- **PRD**: FR-12 (RBAC), FR-11 (logout), FR-3 (responsive design)
- **DESIGN.md**: Components — Navigation (sidebar: 1px rule-light borders, active=paper-dark+vermillion, inactive=ink-light+hover), Layout (sidebar 192px fixed on lg+)
- **EXPERIENCE.md**: Navigation structure (admin sidebar, collapse to hamburger on mobile), "View Site" sidebar link, "Editor Dashboard" subtitle, Access control (viewer read-only, unauthenticated → /login)
- **ARCHITECTURE.md**: AD-4 (admin endpoints), AD-5 (auth flow, middleware), AD-6 (admin/layout.tsx file structure)

## Blocked by

- stories/2-1-user-authentication.md (auth must exist before admin can be protected)
