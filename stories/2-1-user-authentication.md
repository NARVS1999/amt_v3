## Parent

Epic 2 — Admin Content & User Management (docs/epics.md#L164-L183)

## What to build

Build the complete user authentication flow: registration, login, and logout. Create `AuthController` with `register` (creates user with `role: viewer`, returns session), `login` (validates credentials, creates Sanctum session), and `logout` (destroys session). Build the Register page (`/register`) and Login page (`/login`) as client components. After login, redirect to `/admin/posts`. After logout, redirect to `/login`. Include form validation (email format, password min 8 chars, confirmation, uniqueness). Session expires after 24 hours of inactivity. Include PHPUnit feature tests.

## Acceptance criteria

- [ ] `POST /api/register` creates user with `role: viewer` and returns session; validates email, uniqueness, password length (8+), confirmation
- [ ] `POST /api/login` authenticates with email/password, returns session; returns 401 for bad credentials
- [ ] `POST /api/logout` destroys the session
- [ ] Register page at `/register` submits to register API; Login page at `/login` submits to login API
- [ ] Successful login redirects to `/admin/posts`; logout redirects to `/login`
- [ ] PHPUnit feature tests cover registration, login, logout, and validation failures

## Blocked by

- stories/1-3-design-system-components.md (Button, Input components for auth forms)
