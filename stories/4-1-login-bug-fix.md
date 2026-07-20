# Story 4.1: Login Bug Fix

Status: ready-for-dev

## Story

As a registered user,
I want to log in to the admin dashboard,
so that I can manage posts and users.

## Acceptance Criteria

1. Login form at `/login` submits credentials via `POST /api/login` and redirects to `/admin/posts` on success
2. Invalid credentials return 422 with "Invalid email or password." in `errors.email[0]`
3. Session cookie is properly stored by the browser after login (no `Domain=null` in Set-Cookie)
4. All subsequent authenticated API requests (fetch user, admin post CRUD, logout) include the session cookie and are accepted
5. All state-mutating requests (POST/PUT/PATCH/DELETE) pass CSRF validation via `X-XSRF-TOKEN` header
6. Backend PHPUnit tests in `AuthTest.php` continue to pass after fixes
7. Registration, logout, and all admin operations are also unbroken

## Root Causes (must-fix bugs)

### Bug 1: `SESSION_DOMAIN=null` sets cookie domain to literal string "null"

**File:** `backend/.env:34`

```
SESSION_DOMAIN=null
```

The `.env` parser interprets this as the **string `"null"`**, not PHP `null`. When Laravel sends `Set-Cookie`, the `Domain=null` attribute is set literally. Browsers reject cookies with invalid domain values — the session cookie is never stored.

**Fix:** Change to `SESSION_DOMAIN=` (empty) or remove the line. This makes `config('session.domain')` return PHP `null`, and cookies will be set without a domain attribute (browser defaults to the origin host).

### Bug 2: Frontend never sends `X-XSRF-TOKEN` header

**File:** `frontend/lib/auth.ts` (also `frontend/lib/api.ts` for admin operations)

Sanctum's middleware stack in `config/sanctum.php:84` includes `ValidateCsrfToken::class`. For stateful requests, Sanctum's `EnsureFrontendRequestsAreStateful` middleware runs Laravel's CSRF validator, which reads the `X-XSRF-TOKEN` header and compares it against the session's CSRF token.

The frontend calls `GET /sanctum/csrf-cookie` which sets the `XSRF-TOKEN` cookie (encrypted), but the JavaScript **never extracts the cookie value and sends it as the `X-XSRF-TOKEN` header**. This means every POST/PUT/PATCH/DELETE request fails CSRF validation.

The `getCommonInit()` helper in `auth.ts` and all individual `fetch()` calls in `api.ts` lack logic to read the `XSRF-TOKEN` cookie and include it as a header.

**Fix:** Create a `getCookie(name)` helper that reads from `document.cookie`. In `csrfCookie()`, after the fetch, extract the `XSRF-TOKEN` cookie value. Pass it to a shared helper that adds `X-XSRF-TOKEN` header to all stateful requests.

**Cascading impact:**
- `frontend/lib/auth.ts` — `registerUser()`, `loginUser()`, `logoutUser()`
- `frontend/lib/api.ts` — `createPost()`, `updatePost()`, `deletePost()`, `publishPost()`, `updateUserRole()`

All these functions need the `X-XSRF-TOKEN` header. The cleanest fix is to add a shared `withXSRFToken()` wrapper or modify `csrfCookie()` to store the token and a helper to apply it.

### Why tests pass (but production fails)

1. **Bug 1**: Tests use `SESSION_DRIVER=array` (from `phpunit.xml`), not `database`. PHPUnit tests don't actually set real cookies — session state is in-memory.
2. **Bug 2**: Laravel **automatically disables CSRF validation during testing**. See [Laravel docs on CSRF and testing](https://laravel.com/docs/11.x/csrf#csrf-and-testing). The `statefulJson` test helper works without the `X-XSRF-TOKEN` header because `ValidateCsrfToken` is bypassed in the test environment.

## Tasks / Subtasks

- [ ] Fix Bug 1: `SESSION_DOMAIN=null` → empty (AC: 3)
  - [ ] Edit `backend/.env` line 34: `SESSION_DOMAIN=` (empty)
- [ ] Fix Bug 2: Missing `X-XSRF-TOKEN` header (AC: 5)
  - [ ] Add `getCookie(name)` helper to `frontend/lib/auth.ts`
  - [ ] Modify `csrfCookie()` to store the `XSRF-TOKEN` value after fetch
  - [ ] Add `withCsrfHeader()` to apply the `X-XSRF-TOKEN` header to requests
  - [ ] Update `loginUser()`, `registerUser()`, `logoutUser()` to include the header
  - [ ] Update `frontend/lib/api.ts`: `createPost()`, `updatePost()`, `deletePost()`, `publishPost()`, `updateUserRole()`
- [ ] Verify all flows work end-to-end (AC: 1, 2, 3, 4)
- [ ] Run backend PHPUnit tests (AC: 6)
- [ ] Run frontend lint, typecheck, tests, build (AC: 7)

## Dev Notes

### Architecture context

- **Sanctum SPA auth** relies on session cookies stored by the browser. The login flow:
  1. `GET /sanctum/csrf-cookie` — sets `XSRF-TOKEN` (encrypted CSRF token) + `laravel_session` cookie
  2. `POST /api/login` — validates credentials, creates authenticated session
  3. Subsequent requests use the session cookie automatically

- **Middleware stack** for stateful API requests (from `config/sanctum.php`):
  - `EncryptCookies` — decrypts incoming cookies
  - `AddQueuedCookiesToResponse` — queues cookies for response
  - `StartSession` — starts PHP session
  - `AuthenticateSession` — re-authenticates from session
  - `ValidateCsrfToken` — **validates `X-XSRF-TOKEN` header** against session

- **Cookie domain logic** in `config/session.php:160`:
  ```php
  'domain' => env('SESSION_DOMAIN'),
  ```
  When `SESSION_DOMAIN=null` (string), it evaluates to the string `"null"`, not PHP null. When `SESSION_DOMAIN` is not set or empty, it evaluates to PHP null (no domain attribute in Set-Cookie).

### Files to modify

| File | Action | Description |
|------|--------|-------------|
| `backend/.env:34` | UPDATE | Change `SESSION_DOMAIN=null` to `SESSION_DOMAIN=` |
| `frontend/lib/auth.ts` | UPDATE | Add CSRF token extraction + header to all mutations |
| `frontend/lib/api.ts` | UPDATE | Add CSRF token header to all mutations |

### Testing

- Backend: `cd backend && php vendor/bin/phpunit`
- Frontend order: `cd frontend && npm run lint && npx tsc --noEmit && npm test && npx next build`
- Manual: Start both servers, open `http://localhost:3000/login`, attempt login with valid credentials
- Use browser DevTools > Network tab to verify:
  - `Set-Cookie` response headers do NOT contain `Domain=null`
  - `X-XSRF-TOKEN` header is present in POST requests
  - Login succeeds (200) and redirects to `/admin/posts`
  - Admin pages load without 401 errors

### Project Structure Notes

- `frontend/lib/auth.ts` handles auth-specific API calls (login, register, logout, fetchUser)
- `frontend/lib/api.ts` handles admin API calls (post CRUD, user management, publish)
- `backend/.env` is the environment config (not committed, but checked during debug)
- The `getCommonInit()` function in `auth.ts` is only used by auth calls; `api.ts` builds headers inline per function

### Anti-patterns to avoid

- **Do not** add a dependency like `js-cookie` for reading cookies — use `document.cookie` (lightweight, no bundle bloat)
- **Do not** disable CSRF for API routes (that defeats the purpose of Sanctum SPA protection)
- **Do not** skip the `csrfCookie()` call — it must precede each mutation to refresh the token
- **Do not** change Sanctum middleware configuration to bypass CSRF

### References

- [Source: `backend/config/sanctum.php:84`] — `validate_csrf_token` => `ValidateCsrfToken::class`
- [Source: `backend/config/session.php:160`] — `'domain' => env('SESSION_DOMAIN')` reads string "null"
- [Source: `backend/.env:34`] — `SESSION_DOMAIN=null` (string, not PHP null)
- [Source: `frontend/lib/auth.ts:18-25`] — `getCommonInit()` missing X-XSRF-TOKEN
- [Source: `frontend/lib/auth.ts:12-16`] — `csrfCookie()` fetches token but never stores it
- [Source: `frontend/lib/api.ts:92-103`] — `createPost()` missing X-XSRF-TOKEN header
- [Source: `docs/architecture/arch-simplecms-2026-07-20/ARCHITECTURE.md#L346-L357`] — AD-11 Security Checklist includes CSRF
- [Source: `docs/epics.md#L129-NFR-3`] — Security NFR: CSRF protection required
- [Source: `stories/2-1-user-authentication.md`] — Original auth story (tests exist but are blind to these bugs)

## Dev Agent Record

### Agent Model Used

deepseek-v4-flash via BMad create-story workflow

### Debug Log References

Root cause analysis performed via codebase exploration:
1. `backend/.env:34` — `SESSION_DOMAIN=null` as string (PHP `env()` returns string "null")
2. `config/sanctum.php:84` — `validate_csrf_token` middleware is `ValidateCsrfToken::class`
3. `frontend/lib/auth.ts:12-16` — `csrfCookie()` doesn't store/apply the token
4. Tests pass because Laravel disables CSRF in test environment per framework behavior

### Completion Notes List

- Story created as bug-fix under Epic 4 (Bug Fixes)
- Two distinct root causes identified, both must be fixed
- Cascading impact: all 8 mutation functions across `auth.ts` and `api.ts` need CSRF header

### File List

- `stories/4-1-login-bug-fix.md` — this story
- `stories/sprint-status.yaml` — updated with story status
