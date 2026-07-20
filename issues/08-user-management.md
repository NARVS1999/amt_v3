## Parent

Epic 2 — Admin Content & User Management (`docs/epics.md#L164-L185`)

## What to build

Build the user management page at `/admin/users` (admin only). Display stats cards showing total users, admin count, and viewer count. List all users in a table with columns: email, role (dropdown with "Admin" and "Viewer" options), join date, and "Change Role" button. The role dropdown changes take effect immediately via `PATCH /api/admin/users/{id}/role`.

The system prevents an admin from demoting themselves to viewer — the dropdown reverts with the message "At least one admin must exist." Only admin role users can access the user management page (HTTP 403 for viewers).

On the backend, create `GET /api/admin/users` (list all users) and `PATCH /api/admin/users/{id}/role` (change user role) endpoints. Both require authentication and admin role. The role change endpoint validates that at least one admin remains in the system.

## Acceptance criteria

- [ ] `/admin/users` page renders stats cards (total users, admins, viewers)
- [ ] User table lists all users with email, role dropdown, join date
- [ ] Role dropdown allows changing between "Admin" and "Viewer" with immediate effect
- [ ] Admin cannot demote themselves (system prevents and shows message)
- [ ] Role change persists to database immediately
- [ ] Viewer role users are redirected with HTTP 403 when accessing `/admin/users`
- [ ] `GET /api/admin/users` returns all users with auth + admin role check
- [ ] `PATCH /api/admin/users/{id}/role` validates that at least one admin remains
- [ ] Table is responsive: switches to card-stack layout on mobile
- [ ] All design uses CSS custom properties for dark/light mode

## Blocked by

- 04-admin-foundation.md (issues/04-admin-foundation.md)
