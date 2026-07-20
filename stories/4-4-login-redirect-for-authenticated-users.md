# Story 4.4: Login Redirect for Authenticated Users

Status: ready-for-dev

## Story

As a registered user,
I want to be redirected to the admin dashboard when I visit `/login` or `/register` while already authenticated,
so that I don't see a login form I don't need.

## Acceptance Criteria

1. An authenticated user navigating to `/login` is immediately redirected to `/admin/posts` — no flash of the login form
2. An authenticated user navigating to `/register` is immediately redirected to `/admin/posts`
3. An unauthenticated user navigating to `/login` or `/register` sees the auth forms as normal (no redirect)
4. The redirect uses `router.replace()` not `router.push()` — pressing browser back after redirect skips the auth page entirely
5. No visible layout flash or partial render of the auth page before redirect occurs
6. The admin layout's existing auth guard (unauthenticated → redirect to `/login`) is completely unbroken
7. All existing frontend tests pass: `cd frontend && npm run lint && npx tsc --noEmit && npm test && npx next build`
8. All existing backend tests pass: `cd backend && php vendor/bin/phpunit`
9. The `/login` form submission still works: valid credentials → `POST /api/login` → redirect to `/admin/posts`

## Root Cause

### Bug: No auth check on auth pages (login, register)

**Files:** `frontend/app/(auth)/layout.tsx`, `frontend/app/(auth)/login/page.tsx`, `frontend/app/(auth)/register/page.tsx`

The `(auth)` route group has zero auth-awareness:
- `layout.tsx` is a **server component** — no `"use client"`, no auth state, no redirect logic
- `login/page.tsx` and `register/page.tsx` are client components, but they only handle form submission — they never check if the user is already authenticated
- `admin/layout.tsx` has a one-way auth guard: unauthenticated → `/login`. There is no corresponding guard for the reverse direction.

**PRD requirement (FR-10, never implemented):**
> "Authenticated users accessing `/login` are redirected to `/admin/posts`"

This was specified in the PRD but was missed in the original auth implementation (Story 2.1, `2-1-user-authentication.md`). The original story only required:
> "Successful login redirects to `/admin/posts`"

It did not include the reverse: "already-authenticated users should be redirected away from login."

### Fix: Add an auth-check client component to the `(auth)` layout

Create a client component `<AuthCheck>` that:
1. Calls `fetchUser()` on mount (the same function `admin/layout.tsx` uses)
2. If `fetchUser()` succeeds → `router.replace("/admin/posts")` (user is authenticated, redirect away)
3. If `fetchUser()` throws → render `children` (user is not authenticated, show the form)
4. Returns `null` while the check is pending (prevents flash of auth form)

Wrap `children` in `(auth)/layout.tsx` with `<AuthCheck>` to protect both `/login` and `/register`.

## Tasks / Subtasks

- [ ] Create `frontend/app/(auth)/_auth-check.tsx` — client component that:
  - [ ] Imports `fetchUser` from `@/lib/auth` and `useRouter` from `next/navigation`
  - [ ] Calls `fetchUser()` in a `useEffect` on mount
  - [ ] On success: calls `router.replace("/admin/posts")`
  - [ ] On failure: renders `children`
  - [ ] Returns `null` while checking to prevent flash
  - [ ] Uses `cancelled` flag pattern (same as `admin/layout.tsx`) to avoid state updates after unmount
- [ ] Update `frontend/app/(auth)/layout.tsx`:
  - [ ] Import `AuthCheck` from `./_auth-check`
  - [ ] Wrap `{children}` with `<AuthCheck>...</AuthCheck>`
- [ ] Verify redirect behavior (AC: 1, 2, 3, 4, 5):
  - [ ] Log in, navigate to `/login` — verify immediate redirect to `/admin/posts` with no flash
  - [ ] Log in, navigate to `/register` — verify immediate redirect
  - [ ] Log out, navigate to `/login` — verify form renders normally
  - [ ] Press browser back after redirect — verify it skips the auth page and goes to previous non-auth page
  - [ ] Use slow 3G throttling (DevTools) to verify no flash of auth form during check
- [ ] Verify no regressions (AC: 6):
  - [ ] Log out, navigate to `/admin/posts` — verify redirect to `/login` (admin layout guard still works)
  - [ ] Log in with valid credentials on `/login` — verify redirect to `/admin/posts`
  - [ ] Register a new account — verify redirect to `/login`
  - [ ] All admin pages load correctly for authenticated users
- [ ] Run test suites (AC: 7, 8):
  - [ ] `cd frontend && npm run lint`
  - [ ] `cd frontend && npx tsc --noEmit`
  - [ ] `cd frontend && npm test`
  - [ ] `cd frontend && npx next build`
  - [ ] `cd backend && php vendor/bin/phpunit`

## Dev Notes

### Architecture Context

**Auth guard overview (current state + this change):**

Before this story:
```
Public pages (/)         → No auth check
Auth pages (/login, /register) → No auth check ← BUG
Admin pages (/admin/*)   → admin/layout.tsx: fetchUser() fails → redirect /login
```

After this story:
```
Public pages (/)         → No auth check
Auth pages (/login, /register) → (auth)/layout.tsx → AuthCheck: fetchUser() succeeds → redirect /admin/posts
Admin pages (/admin/*)   → admin/layout.tsx: fetchUser() fails → redirect /login
```

**Why a client component in the layout?**
- The `(auth)/layout.tsx` is a server component. Adding `"use client"` to it would prevent it from being used as a server component, and it doesn't need client-side logic itself.
- A client component wrapper (`_auth-check.tsx`) is the idiomatic Next.js pattern for adding client-side behavior to a server component layout.
- The underscore prefix (`_auth-check.tsx`) follows Next.js convention for private/non-route files — it won't be accessible as a route.
- This approach protects **both** `/login` and `/register` without modifying either page component.

**Why `router.replace()` not `router.push()`:**
- `router.push("/admin/posts")` adds the auth page to the browser history stack. Pressing back returns to the auth page, which immediately redirects again — trapping the user.
- `router.replace("/admin/posts")` replaces the current history entry. Pressing back from /admin/posts goes to whatever page the user was on before the auth page.

**Why no flash prevention concern:**
- The component returns `null` while `checking === true`. React renders nothing until the fetch resolves.
- Once resolved, either the user is redirected (never sees auth content) or children render (auth check failed, user sees the form).
- Network latency during the check is invisible — the previous page remains visible in the browser until the redirect fires.

### Files to Modify

| File | Action | Description |
|------|--------|-------------|
| `frontend/app/(auth)/_auth-check.tsx` | **NEW** | Client component that calls `fetchUser()` and redirects authenticated users |
| `frontend/app/(auth)/layout.tsx` | UPDATE | Import and wrap `children` with `<AuthCheck>` |

### Exact Implementation for `_auth-check.tsx`

```tsx
"use client"

import { fetchUser } from "@/lib/auth"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function AuthCheck({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    let cancelled = false

    fetchUser()
      .then(() => {
        if (!cancelled) router.replace("/admin/posts")
      })
      .catch(() => {
        if (!cancelled) setChecking(false)
      })

    return () => { cancelled = true }
  }, [router])

  if (checking) return null

  return <>{children}</>
}
```

**Key details:**
- `useRouter` never changes across renders, so the `[router]` dependency is stable and the effect runs once
- The `cancelled` flag prevents `setChecking(false)` after unmount (same pattern as `admin/layout.tsx`)
- The component uses `fetchUser()` (from `@/lib/auth`) — same function the admin layout uses, no new API surface
- No new imports or dependencies beyond what already exists in the project

### Exact Update for `(auth)/layout.tsx`

**Current (lines 1-3):**
```tsx
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"
```

**After:**
```tsx
import { ThemeToggle } from "@/components/theme-toggle"
import AuthCheck from "./_auth-check"
import Link from "next/link"
```

**Current (line 28):**
```tsx
        {children}
```

**After:**
```tsx
        <AuthCheck>{children}</AuthCheck>
```

Only two changes: add the import, wrap children. The rest of the layout is untouched.

### Testing Notes

- **No existing tests for `(auth)/layout.tsx`** — it's a server component with no test file
- **No existing tests for login or register pages** — they're export-default client components with no separate test files
- **No tests to add or modify** — the redirect logic is trivial and the existing test suite covers the API layer (`auth.test.ts`, `api.test.ts`)
- **Happy-dom limitation:** redirect behavior (`router.replace`) isn't testable with happy-dom — the vitest tests won't exercise navigation. The redirect must be verified manually (see Tasks)
- **Key regression to test manually:** Verify `admin/layout.tsx` still redirects unauthenticated users to `/login`. The AuthCheck component only executes when the `(auth)` layout renders — it has no effect on `/admin/*` routes.

### Anti-patterns to Avoid

- **Do not** convert `(auth)/layout.tsx` to a client component — it doesn't need client logic directly; use a wrapper component for client-side behavior
- **Do not** add the auth check to individual page components — a layout-level check protects all pages in the route group automatically
- **Do not** use `router.push()` instead of `router.replace()` — `replace` avoids the back-button redirect loop
- **Do not** remove the `cancelled` flag — prevents React state updates after unmount (same reason it exists in `admin/layout.tsx`)
- **Do not** add a redirect delay or loading spinner — the check should be fast (same-server API call with session cookie) and invisible to the user
- **Do not** add redirect logic to the backend — the login/register pages are frontend routes; the backend API has no concept of them
- **Do not** try to implement this via middleware (`middleware.ts`) — Sanctum uses httpOnly cookies that aren't accessible from Next.js middleware, and checking auth would require an API call anyway, defeating the purpose of middleware
- **Do not** create a shared auth context for public pages — auth state is only needed in the admin layout and now the auth layout; a global context would add unnecessary complexity

### Integration with Existing Fixes

- **Story 4.1** (`4-1-login-bug-fix.md`): Fixed `SESSION_DOMAIN` and CSRF token handling. The `fetchUser()` function this story depends on works correctly after those fixes.
- **Story 4.2** (`4-2-login-page-mockup-fixes.md`): Fixed Tailwind v4 color token registration. Colors on login/register pages now render correctly.
- **Story 4.3** (`4-3-admin-posts-loading-bug.md`): Added `fetchWithTimeout()` wrapper and `AbortSignal` support. `fetchUser()` already accepts an optional `signal` parameter.
- **This story** is independent — it doesn't modify any files touched by previous stories.

### References

- [Source: `docs/prds/prd-simple-cms-2026-07-20/prd.md#L210`] — FR-10: "Authenticated users accessing `/login` are redirected to `/admin/posts`"
- [Source: `frontend/app/(auth)/layout.tsx`] — Current server component layout, no auth check
- [Source: `frontend/app/(auth)/login/page.tsx`] — Login page, no auth check
- [Source: `frontend/app/(auth)/register/page.tsx`] — Register page, no auth check
- [Source: `frontend/app/admin/layout.tsx:19-27`] — Existing auth guard (one-way: unauthenticated → /login)
- [Source: `frontend/lib/auth.ts:74-83`] — `fetchUser()` function, already accepts optional `AbortSignal`
- [Source: `stories/2-1-user-authentication.md`] — Original auth story (missed FR-10 reverse redirect)

## Previous Story Intelligence (Story 4.3)

- Story 4.3 (`4-3-admin-posts-loading-bug.md`) identified three bugs: no fetch timeout (Bug 1), inconsistent `getApiUrl()` defaults (Bug 2), and duplicate `fetchUser()` calls (Bug 3)
- 4.3 was implemented in commits `b5db083` (feat) and `ceee37d` (fix from code review)
- A `fetchWithTimeout()` utility was added to `frontend/lib/fetch-with-timeout.ts` with timeout and AbortSignal support
- The `fetchUser()` function now accepts an optional `AbortSignal` parameter — AuthCheck should NOT pass a signal (we want it to wait for the real response)
- Pattern established: new utility files go in `frontend/lib/` with clear, single-responsibility naming
- Code review catch: `cancelled` flag pattern is required in `useEffect` cleanup to prevent state updates after unmount — this story follows the same pattern

## Git Intelligence

Last 5 commits:
1. `d05ad10` — chore: mark story 4.3 as done
2. `ceee37d` — fix: address code review findings - TimeoutError, pre-aborted signal check, tests
3. `b5db083` — feat: implement story 4.3 - admin posts loading bug fix (fetch timeout, API URL alignment, admin context)
4. `c468433` — feat: implement story 4.2 - login page mockup fidelity fixes
5. `7909968` — feat: implement story 4.1 - login bug fix

Pattern: Epic 4 stories are small, self-contained bug fixes. Each commit touches only relevant files. This story follows the same pattern — 1 new file, 1 modified file.

## Dev Agent Record

### Agent Model Used

deepseek-v4-flash via BMad create-story workflow

### Debug Log References

Root cause analysis:
1. `frontend/app/(auth)/layout.tsx:1-40` — server component, no auth check
2. `frontend/app/(auth)/login/page.tsx:1-127` — login page has `useState` but no `fetchUser()` on mount
3. `frontend/app/(auth)/register/page.tsx:1-157` — register page has `useState` but no `fetchUser()` on mount
4. `frontend/app/admin/layout.tsx:19-27` — the only auth guard in the app, one-way (unauthenticated → `/login`)
5. `docs/prds/prd-simple-cms-2026-07-20/prd.md#L210` — FR-10 explicitly requires this redirect but it was never implemented

### Completion Notes List

- Story created under Epic 4 (Bug Fixes & Hardening)
- This is a PRD compliance fix: FR-10 was specified but never implemented in Story 2.1
- Root cause: missing auth check on `(auth)` route group
- Fix: add `<AuthCheck>` client component wrapper to `(auth)/layout.tsx`
- One new file, one modified file — minimal footprint
- No backend changes needed (redirect is frontend-only based on session cookie)

### File List

- `stories/4-4-login-redirect-for-authenticated-users.md` — this story
- `stories/sprint-status.yaml` — updated with story status
