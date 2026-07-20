## What to build

Implement the full authentication flow: user registration, login, and logout. Create the auth pages (login, register) styled with the retro newspaper aesthetic. Wire the login link in the public header to the login page. After successful login, redirect to `/admin/posts`.

This slice cuts through:
- Backend: `POST /api/register`, `POST /api/login`, `POST /api/logout` endpoints, Sanctum session config
- Frontend: `(auth)/login/page.tsx`, `(auth)/register/page.tsx`, auth state in header (login → user menu/logout)
- Tests: register validates fields, login handles invalid credentials, logout destroys session, redirect logic

## Acceptance criteria

- [ ] Registration form at `/register` with email, password, confirm password — creates user with role "viewer"
- [ ] Validation errors appear below the invalid field in vermillion text; field border turns vermillion
- [ ] Successful registration redirects to `/login` with a success message
- [ ] Login form at `/login` with email and password
- [ ] Invalid credentials return "Invalid email or password" (never reveals which field is wrong)
- [ ] Successful login creates a session and redirects to `/admin/posts`
- [ ] Authenticated users visiting `/login` redirect to `/admin/posts`
- [ ] Logout button in admin header destroys session, redirects to `/login`
- [ ] Public header login link changes to user email/logout when authenticated
- [ ] Page microcopy uses newspaper terminology: "Press Room" (login header), "New Account" (register header)
- [ ] `POST /api/register` returns 422 with field errors on validation failure
- [ ] `POST /api/login` returns 422 with generic message on invalid credentials
- [ ] `POST /api/logout` returns 204 and clears session

## Blocked by

None — scaffolding exists (story 1-1), backend PostController exists
