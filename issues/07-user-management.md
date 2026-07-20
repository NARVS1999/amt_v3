## What to build

Create the user management page at `/admin/users` for admin users. Display a table of all users with their email, role, join date, and a role change dropdown. Role changes take effect immediately. Admins cannot demote themselves.

This slice cuts through:
- Backend: `GET /api/admin/users` (all users), `PATCH /api/admin/users/{id}/role` (change role)
- Frontend: `admin/users/page.tsx` with stats cards, user table, role dropdown
- Tests: role change flow, self-demotion prevention, viewer access blocked

## Acceptance criteria

- [ ] "Users" link in admin sidebar navigates to `/admin/users`
- [ ] Page shows stats cards at top: Total Users, Admins, Viewers (counts from API)
- [ ] User table displays: email, role badge, join date, role dropdown
- [ ] Role dropdown shows current role with options: "Admin" and "Viewer"
- [ ] Selecting a different role changes it immediately (no "Save" button needed)
- [ ] Role badge styling: "Admin" uses ink background with paper text; "Viewer" uses paper-dark background with ink-light text and rule-light border
- [ ] Self-demotion is prevented: if the current user selects "Viewer" for their own account, the system rejects it with message "At least one admin must exist" and the dropdown reverts
- [ ] Viewer users cannot access `/admin/users` (redirect or HTTP 403)
- [ ] Page microcopy: "Press Corps" heading, user statistics
- [ ] Backend: `GET /api/admin/users` returns all users with id, email, role, created_at
- [ ] Backend: `PATCH /api/admin/users/{id}/role` validates new role, prevents self-demotion
- [ ] Backend: returns 422 with error message when self-demotion is attempted
- [ ] Backend: both endpoints require admin role

## Blocked by

Issue #04 — Admin Shell with Dashboard (need admin layout and auth)
