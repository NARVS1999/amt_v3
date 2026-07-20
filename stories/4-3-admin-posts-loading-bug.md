# Story 4.3: Admin Posts Page Loading Bug Fix

Status: ready-for-dev

## Story

As an admin user,
I want the admin posts page to always load correctly and display a clear message when there's a problem,
so that I never get stuck staring at "Loading dispatches..." indefinitely.

## Acceptance Criteria

1. Admin posts page at `/admin/posts` shows "Loading dispatches..." on initial load, then renders the post table or an error state within a reasonable timeout (≤15s)
2. If the backend is unreachable or returns an error, the page shows a clear error message (e.g., "Failed to load dispatches.") — not an indefinite loading spinner
3. The page recovers correctly when navigating between pages (pagination) — a failed page load does not leave the previous page's `cancelled` flag preventing a retry
4. Admin layout and admin posts page do NOT make duplicate `GET /api/user` requests on mount
5. All authenticated admin API calls (`fetchAdminPosts`, `fetchAdminPost`, `createPost`, `updatePost`, `deletePost`, `publishPost`, `updateUserRole`, `fetchUsers`) properly handle network timeouts
6. `getApiUrl()` is consistent between `lib/auth.ts` and `lib/api.ts` — setting `NEXT_PUBLIC_API_URL=http://localhost:8000` works correctly for all API calls
7. All existing frontend tests pass: `cd frontend && npm run lint && npx tsc --noEmit && npm test && npx next build`
8. All existing backend tests pass: `cd backend && php vendor/bin/phpunit`

## Root Causes

### Bug 1: No fetch timeout/AbortController on any admin API call

**Files:** `frontend/lib/api.ts:78-89` (`fetchAdminPosts`), `frontend/lib/auth.ts:74-83` (`fetchUser`), all admin fetch functions

Every `fetch()` call in the admin layer lacks an `AbortController` or any timeout mechanism. If the backend server is unreachable, slow, or has a CORS preflight issue, the `fetch` promise hangs indefinitely.

The admin posts page (`admin/posts/page.tsx:44-55`) calls `fetchAdminPosts(currentPage)` with no timeout:

```typescript
try {
    const res = await fetchAdminPosts(currentPage)  // hangs forever
    // ...
} catch {
    if (!cancelled) setError("Failed to load posts.")
} finally {
    if (!cancelled) setLoading(false)  // NEVER REACHED if fetch hangs
}
```

Since `setLoading(false)` is never called, the component stays in the loading state showing "Loading dispatches..." forever.

**Fix:** Add an `AbortController` with a reasonable timeout (e.g., 10s) to all fetch calls. Create a reusable `fetchWithTimeout()` wrapper or modify each `fetch` to accept an optional `AbortSignal`. For the admin posts page specifically, pass a signal that also aborts on component unmount (via `useEffect` cleanup).

### Bug 2: Inconsistent `getApiUrl()` defaults between `auth.ts` and `api.ts`

**File:** `frontend/lib/auth.ts:8-10`

```typescript
function getApiUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/+$/, "")
}
```
Default: `http://localhost:8000` (no `/api`)

**File:** `frontend/lib/api.ts:29-31`

```typescript
function getApiUrl(): string {
  return (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api").replace(/\/+$/, "")
}
```
Default: `http://localhost:8000/api` (includes `/api`)

When `NEXT_PUBLIC_API_URL` is **not set** (using defaults), both work correctly:
- `auth.ts`: `http://localhost:8000 + /api/user` → `http://localhost:8000/api/user` ✅
- `api.ts`: `http://localhost:8000/api + /admin/posts` → `http://localhost:8000/api/admin/posts` ✅

When `NEXT_PUBLIC_API_URL` is explicitly set to `http://localhost:8000/api`:
- `auth.ts`: `http://localhost:8000/api + /api/user` → `http://localhost:8000/api/api/user` ❌ Double `/api`
- `api.ts`: `http://localhost:8000/api + /admin/posts` → `http://localhost:8000/api/admin/posts` ✅

When `NEXT_PUBLIC_API_URL` is explicitly set to `http://localhost:8000`:
- `auth.ts`: `http://localhost:8000 + /api/user` → `http://localhost:8000/api/user` ✅
- `api.ts`: `http://localhost:8000 + /admin/posts` → `http://localhost:8000/admin/posts` ❌ Missing `/api`

**Fix:** Align both functions. The simplest approach: `auth.ts` default to `http://localhost:8000` (no `/api`) and construct `/api/user` explicitly. `api.ts` default to `http://localhost:8000` (no `/api`) and construct `/api/admin/posts` explicitly. That way both work identically when `NEXT_PUBLIC_API_URL` is set.

Or: `auth.ts` and `api.ts` can share a single `getApiUrl()` from a common module.

### Bug 3: Duplicate `fetchUser()` calls between admin layout and admin posts page

**File:** `frontend/app/admin/layout.tsx:17-23`

```typescript
useEffect(() => {
    fetchUser()
      .then(() => setChecking(false))
      .catch(() => { router.push("/login") })
}, [router])
```

**File:** `frontend/app/admin/posts/page.tsx:33-35`

```typescript
try {
    const user = await fetchUser()  // second call!
    if (!cancelled) setIsAdmin(user.role === "admin")
```

The layout already calls `fetchUser()` and only renders children after it succeeds. Then the posts page calls `fetchUser()` again. That's two sequential `GET /api/user` requests on every navigation to `/admin/posts`.

**Fix:** Pass the user from layout to children via context, or have the layout store the user and make it available. Alternatively, since the layout already guards auth, the posts page can skip the `fetchUser()` call and default to admin permissions (layout redirects if not authenticated).

## Tasks / Subtasks

- [ ] Fix Bug 1: Add fetch timeout/AbortController to all admin API calls (AC: 1, 2, 3, 5)
  - [ ] Create `frontend/lib/fetch-with-timeout.ts` with a reusable `fetchWithTimeout(url, options, timeoutMs?)` wrapper that uses `AbortController`
  - [ ] Update `frontend/lib/api.ts`: `fetchAdminPosts()`, `fetchAdminPost()`, `fetchUsers()`, `createPost()`, `updatePost()`, `deletePost()`, `publishPost()`, `updateUserRole()` to accept optional `AbortSignal` and pass it through to `fetch`
  - [ ] Update `frontend/lib/auth.ts`: `fetchUser()` to accept optional `AbortSignal`
  - [ ] Update `frontend/app/admin/posts/page.tsx`:
    - Pass an `AbortController.signal` to `fetchAdminPosts()` and `fetchUser()`
    - Abort the controller in the `useEffect` cleanup function (so unmount cancels the request)
    - Add a client-side timeout fallback: if fetch doesn't resolve within 10s, show error state
  - [ ] Check other admin pages (`create/page.tsx`, `[id]/edit/page.tsx`, `admin/users/page.tsx`) for similar hanging-loading issues
- [ ] Fix Bug 2: Align `getApiUrl()` defaults (AC: 6)
  - [ ] Option A (Recommended): Extract `getApiUrl()` into `frontend/lib/api.ts` (keep the `/api` default), and have `auth.ts` import it instead of redefining
  - [ ] Option B: Change both defaults to `http://localhost:8000` and construct paths explicitly with `/api` prefix
  - [ ] Ensure both `auth.ts` and `api.ts` produce correct URLs whether `NEXT_PUBLIC_API_URL` is set or not
  - [ ] Verify `getStorageUrl()` in `api.ts` still works correctly after the change
- [ ] Fix Bug 3: Eliminate duplicate `fetchUser()` calls (AC: 4)
  - [ ] Option A: Pass user data from layout to children via React Context
  - [ ] Option B: Since layout already guards auth, skip `fetchUser()` in posts page and default `isAdmin` to `true` (only admins reach admin pages)
  - [ ] Ensure viewer users still correctly see the read-only view (no action buttons)
- [ ] Verify all flows work (AC: 1, 2, 3)
  - [ ] Start both servers
  - [ ] Navigate to `/admin/posts` — verify loading state appears and transitions to post table
  - [ ] Simulate backend downtime (stop backend) — verify page shows error after timeout
  - [ ] Test pagination — verify navigating pages works
  - [ ] Test with `NEXT_PUBLIC_API_URL` set and unset
  - [ ] Verify admin layout only makes ONE `GET /api/user` call on mount
- [ ] Run test suites (AC: 7, 8)
  - [ ] `cd frontend && npm run lint`
  - [ ] `cd frontend && npx tsc --noEmit`
  - [ ] `cd frontend && npm test`
  - [ ] `cd frontend && npx next build`
  - [ ] `cd backend && php vendor/bin/phpunit`

## Dev Notes

### Architecture Context

- **Admin posts page** (`frontend/app/admin/posts/page.tsx`) is a `"use client"` component that:
  1. Calls `fetchUser()` to check auth and admin status (line 34)
  2. Calls `fetchAdminPosts(currentPage)` to load posts (line 45)
  3. Uses `cancelled` flag to avoid state updates after unmount (lines 30, 59)
  4. Shows "Loading dispatches..." at line 98-99 while `loading === true`
  5. Error is handled but only if the try/catch resolves — a hanging fetch never reaches the catch

- **Admin layout** (`frontend/app/admin/layout.tsx`) independently calls `fetchUser()` and delays rendering children until authenticated (lines 17-27)

- **Existing `cancelled` pattern** (`page.tsx:30, 59`) prevents state updates after unmount but does NOT abort the HTTP request itself. The network request continues in the background, wasting resources.

- **Cookie.ts** (`frontend/lib/cookie.ts:1-13`) already exists from story 4.1 with `getCookie()` and `withXsrfToken()` helpers. These don't need modification.

### Files to Modify

| File | Action | Description |
|------|--------|-------------|
| `frontend/lib/api.ts` | UPDATE | Align `getApiUrl()` default; add `AbortSignal` param to all admin fetch functions |
| `frontend/lib/auth.ts` | UPDATE | Align `getApiUrl()` default; add `AbortSignal` param to `fetchUser()` |
| `frontend/app/admin/posts/page.tsx` | UPDATE | Add AbortController in useEffect; pass signal to fetch calls; abort on cleanup; optionally skip duplicate `fetchUser()` |
| `frontend/app/admin/layout.tsx` | UPDATE | Optionally expose user via context |
| `frontend/app/admin/posts/__tests__/page.test.tsx` | UPDATE | Update tests if `fetchUser()` is removed from posts page |
| `frontend/lib/__tests__/api.test.ts` | UPDATE | Add tests for timeout behavior |
| `frontend/lib/__tests__/auth.test.ts` | UPDATE | Add tests for timeout behavior |

### Testing Notes

- **Happy-dom limitation:** Tests in happy-dom won't exercise real network behavior. The timeout/AbortSignal must be tested at the unit level (verify the signal is passed to fetch).
- **Existing test pattern for loading state** (`page.test.tsx:34-38`): uses `vi.fn(() => new Promise(() => {}))` to simulate a hanging fetch. After the fix, this test may need to be updated to simulate a timeout resolution.
- **Existing test mock pattern** (`page.test.tsx:48-52`): chains `.mockResolvedValueOnce()` for multiple fetch calls. If `fetchUser()` is removed from the page, the tests need only one `mockResolvedValueOnce()` for `fetchAdminPosts`.
- **New test needed:** Verify that `AbortController.signal` propagates through `fetchAdminPosts()` when an optional signal is passed.

### Anti-patterns to Avoid

- **Do not** add a dependency like `ky`, `axios`, or `react-query` — keep using native `fetch` with `AbortController`
- **Do not** set `SESSION_DRIVER` or other backend configs — this is a frontend-only fix
- **Do not** change the `cancelled` flag pattern — it's correct for preventing state updates after unmount, just add actual request abortion via `AbortController`
- **Do not** add a global timeout for all fetches (e.g., in `getCommonInit`) without per-call override — public `fetchPost`/`fetchPosts` calls use ISR `next: { revalidate: 60 }` and should not be interrupted by an arbitrary timeout
- **Do not** modify the public server components (`(public)/posts/[slug]/page.tsx`) — they don't need timeouts since Next.js handles server-side fetch timeouts natively
- **Do not** remove `fetchUser()` from layout — it's the auth guard that redirects unauthenticated users to login

### Integration with Existing Fixes

- Story 4.1 (`4-1-login-bug-fix.md`) fixed CSRF token handling (`SESSION_DOMAIN`, `X-XSRF-TOKEN` header). The `cookie.ts` file and `withXsrfToken()` helper are already in place and work correctly.
- Story 4.2 (`4-2-login-page-mockup-fixes.md`) fixed Tailwind v4 color token registration in `@theme inline` block. Custom colors now generate utility classes.
- This story is independent of those fixes — it addresses a different class of bug (network resilience, not CSS or auth configuration).

### Git Intelligence

Last 5 commits:
1. `c468433` — feat: implement story 4.2 (login page mockup fidelity fixes)
2. `7909968` — feat: implement story 4.1 (login bug fix)
3. `67bf58e` — feat: implement story 3.1 (design alignment prototype mockup fidelity)
4. `ebfc8c7` — feat: implement story 2.6 (user management / "Press Corps")
5. `48a1078` — feat: implement story 2.5 (post editing, publishing, and deletion)

Pattern observed: each story commit is a self-contained vertical slice. Story 4.1 introduced `frontend/lib/cookie.ts` as a new file. This story should follow the same pattern — add `fetch-with-timeout.ts` as a new file, modify existing files minimally.

## Dev Agent Record

### Agent Model Used

deepseek-v4-flash via BMad create-story workflow

### Debug Log References

Root cause analysis:
1. `frontend/app/admin/posts/page.tsx:29-60` — `useEffect` has no abort mechanism for hanging fetches
2. `frontend/app/admin/posts/page.tsx:45` — `fetchAdminPosts(currentPage)` with no timeout
3. `frontend/app/admin/posts/page.tsx:53-54` — `setLoading(false)` never reached if fetch hangs
4. `frontend/lib/auth.ts:74-83` — `fetchUser()` has no `AbortSignal` parameter
5. `frontend/lib/api.ts:78-89` — `fetchAdminPosts()` has no `AbortSignal` parameter
6. `frontend/lib/auth.ts:8-10` vs `frontend/lib/api.ts:29-31` — inconsistent `getApiUrl()` defaults
7. `frontend/app/admin/layout.tsx:17-23` + `frontend/app/admin/posts/page.tsx:33-35` — duplicate `fetchUser()`
8. Existing test `page.test.tsx:34-38` hangs on a frozen promise — verifies the bug exists

### Completion Notes List

- Story created under Epic 4 (Bug Fixes & Hardening)
- Three distinct root causes identified, all must be fixed
- Bug 1 (no fetch timeout) is the primary cause of the "Loading dispatches..." hang
- Bug 2 (inconsistent API URL defaults) is a latent configuration bug
- Bug 3 (duplicate fetchUser) is a performance optimization that also simplifies the fix for Bug 1
- All three bugs affect the admin experience but only Bug 1 causes the indefinite loading state

### File List

- `stories/4-3-admin-posts-loading-bug.md` — this story
- `stories/sprint-status.yaml` — updated with story status
