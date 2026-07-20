## Parent

Epic 2 — Admin Content & User Management (docs/epics.md#L164-L183)

## What to build

Build the user management interface for admin users. Create `UserController` with `index` (list all users) and `updateRole` (change user role) actions. Build the user management page (`/admin/users`) as a client component showing all users in a table (email, role badge, created date, role change dropdown). Role change takes effect immediately via API call. Prevent admin self-demotion (at least one admin must exist). Include confirmation for role changes. Apply `EnsureUserIsAdmin` middleware.

## Acceptance criteria

- [ ] `GET /api/admin/users` returns all users with email, role, and dates
- [ ] `PATCH /api/admin/users/{id}/role` changes user role; returns 422 if self-demotion attempted
- [ ] User management page renders user table with role dropdown per user
- [ ] Role change takes effect immediately on selection
- [ ] Self-demotion is blocked with an error message
- [ ] Viewers see read-only user list (no role change controls)

## Blocked by

- stories/2-2-admin-foundation.md (admin layout + RBAC middleware)
