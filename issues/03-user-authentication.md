## Parent

Epic 2 — Admin Content & User Management (`docs/epics.md#L164-L185`)

## What to build

Build the user authentication system: registration, login, and logout flows using Laravel Sanctum session-based auth. Create three client-side pages: `/register` (email, password, password confirmation — defaults to viewer role), `/login` (email, password), and the logout action. New accounts are assigned the "viewer" role by default.

On the frontend, create the auth page layout (separate from the public layout) with the "Press Room" header and "New Account" register page header per microcopy conventions. Handle form validation with inline error messages in vermillion. Successful registration redirects to login with a prompt. Successful login redirects to `/admin/posts`. Already-authenticated users visiting `/login` or `/register` are redirected to `/admin/posts`. Session expires after 24 hours of inactivity.

Backend: create `AuthController` with register, login, logout actions. Add Laravel Form Request validation (`RegisterRequest`). Configure Sanctum for SPA session-based auth. Rate limiting on auth endpoints (60 requests/minute).

## Acceptance criteria

- [ ] `/register` page renders with email, password, password confirmation fields; creates user with role="viewer"
- [ ] Validation errors appear inline below the invalid field in vermillion text
- [ ] Successful registration redirects to `/login` with success message
- [ ] `/login` page renders with email and password fields
- [ ] Invalid credentials return "Invalid email or password" (does not reveal which field is wrong)
- [ ] Successful login creates a session and redirects to `/admin/posts`
- [ ] Already-authenticated users visiting `/login` or `/register` are redirected to `/admin/posts`
- [ ] Logout button in admin header destroys session and redirects to `/login`
- [ ] Auth pages use the "Press Room" header microcopy; register page uses "New Account"
- [ ] Rate limiting (60 requests/minute) is configured on auth endpoints
- [ ] Session expires after 24 hours of inactivity
- [ ] All forms have CSRF protection
- [ ] Passwords are hashed with bcrypt (Laravel default)

## Blocked by

None — can start immediately.
