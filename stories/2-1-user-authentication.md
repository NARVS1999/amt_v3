## Parent

Epic 2 — Admin Content & User Management (docs/epics.md#L164-L183)

## What to build

Build the complete user authentication flow: registration, login, and logout. Create `AuthController` with `register` (creates user with `role: viewer`, returns session), `login` (validates credentials, creates Sanctum session), and `logout` (destroys session). Build the Register page (`/register`) and Login page (`/login`) as client components. After login, redirect to `/admin/posts`. After logout, redirect to `/login`. Include form validation (email format, password min 8 chars, confirmation, uniqueness). Session expires after 24 hours of inactivity. Include PHPUnit feature tests.

Use newspaper terminology in UI: "Press Room" (login header), "New Account" (register header), "Invalid email or password" (error message — never reveal which field is wrong).

## Acceptance criteria

- [ ] `POST /api/register` creates user with `role: viewer` and returns session; validates email, uniqueness, password length (8+), confirmation
- [ ] `POST /api/login` authenticates with email/password, returns session; returns 401 for bad credentials
- [ ] `POST /api/logout` destroys the session
- [ ] Register page at `/register` submits to register API; Login page at `/login` submits to login API
- [ ] Successful login redirects to `/admin/posts`; logout redirects to `/login`
- [ ] Validation errors appear below the field in vermillion text; field border turns vermillion
- [ ] Error fields use `aria-describedby` for screen reader association
- [ ] Required fields marked with vermillion asterisk
- [ ] Password field has `autocomplete` attribute
- [ ] PHPUnit feature tests cover registration, login, logout, and validation failures

## References

- **Epics**: FR-9 (register), FR-10 (login), FR-11 (logout), FR-12 (RBAC)
- **PRD**: FR-9 (register — email, password, confirmation, viewer role default), FR-10 (login — session, redirect to admin), FR-11 (logout — destroy session, redirect to login), FR-12 (role-based access)
- **DESIGN.md**: Components (inputs, buttons), Typography (label-caps for labels, body-md for inputs), Theme toggle must be visible on login/register pages
- **EXPERIENCE.md**: Voice & Tone (newspaper terminology: "Press Room", "New Account"), Form accessibility (labels, error messages in vermillion), Validation behavior, Auth flow (redirect to admin on login)
- **ARCHITECTURE.md**: AD-4 (POST /api/register, /api/login, /api/logout), AD-5 (Sanctum session flow, bcrypt, CSRF, 24h session expiry)

## Blocked by

- stories/1-3-design-system-components.md (Button, Input components for auth forms)
