## Parent

Epic 2 — Admin Content & User Management (docs/epics.md#L164-L183)

## What to build

Build the user management interface for admin users. Create `UserController` with `index` (list all users) and `updateRole` (change user role) actions. Build the user management page (`/admin/users`) as a client component showing all users in a table (email, role badge, created date, role change dropdown). Role badge styling: "Admin" uses ink background with paper text; "Viewer" uses paper-dark background with ink-light text and rule-light border. Stats cards at top: Total Users, Admins, Viewers. Role change takes effect immediately via API call (no "Save" button). Prevent admin self-demotion with error message "At least one admin must exist." Viewer users cannot access the page. Apply `EnsureUserIsAdmin` middleware. Page heading: "Press Corps".

## Acceptance criteria

- [ ] `GET /api/admin/users` returns all users with email, role, and dates
- [ ] `PATCH /api/admin/users/{id}/role` changes user role; returns 422 if self-demotion attempted
- [ ] User management page renders user table with role dropdown per user
- [ ] Role badge: "Admin"=ink bg+paper text, "Viewer"=paper-dark bg+ink-light text+rule-light border
- [ ] Stats cards at top: Total Users, Admins, Viewers
- [ ] Role change takes effect immediately on selection (no Save button)
- [ ] Self-demotion is blocked with error message "At least one admin must exist"
- [ ] Viewers see read-only user list (no role change controls)
- [ ] Page heading: "Press Corps"

## References

- **Epics**: FR-13 (user management), UX-DR18 (role dropdown with immediate effect)
- **PRD**: FR-13 (user list with email, role, date; admin changes role via dropdown; immediate effect; self-demotion prevention; viewer cannot access)
- **DESIGN.md**: Badges (ink bg+paper text for "Admin", paper-dark+ink-light+rule-light border for "Viewer"), Navigation (sidebar Users link)
- **EXPERIENCE.md**: User management page (stats cards, user table, role dropdown), Role change (immediate, no Save button), Self-demotion blocked ("At least one admin must exist"), "Press Corps" heading, Access control (viewer blocked)
- **ARCHITECTURE.md**: AD-4 (GET /api/admin/users, PATCH /api/admin/users/{id}/role), AD-6 (UserController, EnsureUserIsAdmin middleware)

## Blocked by

- stories/2-2-admin-foundation.md (admin layout + RBAC middleware)
