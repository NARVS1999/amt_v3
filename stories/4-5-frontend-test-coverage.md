# Story 4.5: Frontend Test Coverage — Uncovered Components

Status: ready-for-dev

## Story

As a developer maintaining SimpleCMS,
I want comprehensive test coverage for all UI components and utility modules,
so that regressions are caught automatically and the test suite provides confidence in the codebase.

## Acceptance Criteria

1. **Every component and utility module listed below has a corresponding test file** in a `__tests__/` directory adjacent to the source file, following the existing project convention (`src/component.tsx` → `src/__tests__/component.test.tsx`)
2. **Each test file follows the established patterns:**
   - `import { describe, it, expect, vi, beforeEach } from "vitest"`
   - `import { render, screen } from "@testing-library/react"` for component tests
   - `import userEvent from "@testing-library/user-event"` for interaction tests
   - Uses `vi.stubGlobal("fetch", ...)` for network mocking (no `vi.mock("@/lib/api")`)
   - Uses `vi.mock("next/navigation", ...)` for Next.js router/params mocks
   - Uses `vi.mock("@tiptap/react", ...)` for TipTap editor mocks (where needed)
3. **Components render basic states correctly** (default render, children, className passthrough)
4. **Interactions are tested** (click, type, drag, etc.) where the component has user interactivity
5. **Edge cases are covered** (loading, error, empty states, disabled states)
6. **All existing tests still pass:** `cd frontend && npm run lint && npx tsc --noEmit && npm test && npx next build`
7. **No test introduces real DOM dependencies** — happy-dom is sufficient for all tests (no jsdom-required features)

## Components & Modules to Cover

### Group A: UI Components (`frontend/components/ui/`)

#### A1. `pagination.tsx` — Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext, PaginationEllipsis

| Test case | What to assert |
|-----------|---------------|
| Default render | `<Pagination>` renders a `<nav>` with `aria-label="pagination"` |
| `PaginationContent` renders children as `<li>` items | Renders inside `<ul>` |
| `PaginationLink` renders as `<a>` element | href prop sets `href` attribute |
| `PaginationLink` active state | `aria-current="page"` when `isActive` is true |
| `PaginationLink` disabled state | `aria-disabled` attribute, `pointer-events-none` class, `tabIndex={-1}` |
| `PaginationPrevious` renders ← PREV | Contains "PREV" text, `aria-label="Go to previous page"` |
| `PaginationNext` renders NEXT → | Contains "NEXT" text, `aria-label="Go to next page"` |
| `PaginationEllipsis` renders … | Contains `…`, `aria-hidden` attribute |

#### A2. `table.tsx` — Table, TableHeader, TableBody, TableFooter, TableHead, TableRow, TableCell, TableCaption

| Test case | What to assert |
|-----------|---------------|
| `Table` renders children inside `<table>` | Wrapped in a `<div>` with `overflow-auto` |
| `TableHeader` renders `<thead>` | Has `bg-paper-dark` class |
| `TableBody` renders `<tbody>` | Renders children |
| `TableFooter` renders `<tfoot>` | Has `border-t-2 border-rule` |
| `TableRow` renders `<tr>` | Has `hover:bg-paper-dark` behavior |
| `TableHead` renders `<th>` | Has `text-label-caps` class |
| `TableCell` renders `<td>` | Renders content |
| `TableCaption` renders `<caption>` | Has `text-caption` class |
| Full table renders | All children render in correct DOM hierarchy |

#### A3. `stamp.tsx` — Stamp, HankoSeal

| Test case | What to assert |
|-----------|---------------|
| `Stamp` renders children | Text content rendered |
| `Stamp` has vermillion styling | Has `border-vermillion text-vermillion` classes |
| `Stamp` has -3deg rotation | Has `-rotate-3` class |
| `HankoSeal` renders the 印 character | Contains `印` text |
| `HankoSeal` renders with `size="sm"` | Smaller dimensions |
| `HankoSeal` renders with `size="md"` (default) | `h-16 w-16` classes |
| `Stamp` forwards `className` | Custom class applied |
| `HankoSeal` forwards `className` | Custom class applied |

#### A4. `dialog.tsx` — Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DeleteDialogContent

| Test case | What to assert |
|-----------|---------------|
| `DeleteDialogContent` renders warning stamp | "WARNING" text visible |
| `DeleteDialogContent` renders post title | Post title prop displayed in vermillion |
| `DeleteDialogContent` renders message | Warning message visible |
| `DeleteDialogContent` renders Cancel + Delete buttons | Both buttons present, Cancel is secondary, Delete is vermillion |
| `DeleteDialogContent` calls onConfirm | Clicking Delete fires `onConfirm` |
| `DeleteDialogContent` calls onCancel | Clicking Cancel fires `onCancel` |
| `DialogTitle` renders children | Title text rendered with `text-display-sm` |
| `DialogDescription` renders children | Description text rendered with `text-body-md` |

**Note on testing:** The `@base-ui/react` Dialog primitive uses Portal, which renders outside the normal DOM tree in testing. For `DeleteDialogContent`, test what renders inside it (Stamp, title, buttons, message) rather than full Dialog open/close flow. The portal behavior is the library's responsibility.

### Group B: Utility Modules (`frontend/lib/`)

#### B1. `cookie.ts` — getCookie, withXsrfToken

| Test case | What to assert |
|-----------|---------------|
| `getCookie` returns null when cookie doesn't exist | `getCookie("nonexistent")` === `null` |
| `getCookie` returns value when cookie exists | Stub `document.cookie`, verify value decoded |
| `getCookie` returns null when `document` is undefined | Server-side rendering guard |
| `withXsrfToken` adds XSRF-TOKEN header | When cookie exists, `X-XSRF-TOKEN` is added |
| `withXsrfToken` returns headers unchanged when no token | When no cookie, headers object is returned as-is |
| `getCookie` handles URL-encoded values | `decodeURIComponent` is called |

#### B2. `fetch-with-timeout.ts` — fetchWithTimeout, TimeoutError

| Test case | What to assert |
|-----------|---------------|
| `TimeoutError` is an Error subclass | `name` is `"TimeoutError"`, message contains timeout ms |
| `fetchWithTimeout` returns response on success | Normal fetch path works |
| `fetchWithTimeout` throws on timeout | Timeout after short duration → `TimeoutError` |
| `fetchWithTimeout` respects external AbortSignal | Externally aborted → reject with abort error |
| `fetchWithTimeout` handles pre-aborted signal | Signal already aborted → immediate reject |
| `fetchWithTimeout` cleans up timeout on success | `clearTimeout` called after fetch resolves |
| `fetchWithTimeout` cleans up timeout on error | `clearTimeout` called after fetch rejects |
| `fetchWithTimeout` uses default timeout (15000ms) | Default parameter value |

#### B3. `admin-context.tsx` — AdminContext, useAdminUser

| Test case | What to assert |
|-----------|---------------|
| `useAdminUser` returns null outside provider | Renders without AdminContext provider → returns `null` |
| `useAdminUser` returns user inside provider | Wrapped in `<AdminContext>` with user → returns user |
| `useAdminUser` returns null when context value is null | `<AdminContext value={{ user: null }}>` → returns `null` |

### Group C: Feature Components (`frontend/components/`)

#### C1. `image-upload.tsx` — ImageUpload

| Test case | What to assert |
|-----------|---------------|
| Renders "Featured Image" label | Label text visible |
| Renders drop-zone placeholder | "Click to browse or drag and drop an image" visible |
| Hidden file input renders | `input[type="file"]` exists with correct `accept` attribute |
| Shows error message when `error` prop is set | Error text renders in vermillion |
| Clicking drop zone triggers file input | File input `click()` is called (verify via ref mock or spy) |
| Shows preview after file selected | **Mock `FileReader`** → preview image shows, "Remove" button appears |
| "Remove" clears selection | Clicking Remove → preview gone, `onFileChange(null)` called |
| Shows filename after selection | Filename displayed in the preview area |
| `onFileChange` called when file selected | Mocked callback receives the File object |

**Key details for File mocking:**
- Create a `File` object: `new File(["dummy"], "test.png", { type: "image/png" })`
- Mock `FileReader` globally to avoid actual file reading
- Mock `URL.createObjectURL` if needed

#### C2. `rich-text-editor.tsx` — RichTextEditor, ToolbarButton

| Test case | What to assert |
|-----------|---------------|
| Renders editor tool bar | Bold, Italic, H1, H2, List, Link buttons present |
| Editor content area renders | `data-testid="editor-content"` (via TipTap mock) |
| Toolbar button active state | Active button gets `bg-vermillion text-white` classes |
| Toolbar button inactive state | Inactive button gets `text-ink-light hover:*` classes |
| `onChange` is called when editor updates | **Skip if TipTap mock is too complex** — test via button clicks |
| Error state renders border | `error` prop → `border-vermillion` class on container |

**Key: Use existing TipTap mock pattern** (same as CreatePostPage/EditPostPage tests):
```tsx
vi.mock("@tiptap/react", () => ({
  useEditor: vi.fn(() => ({...})),
  EditorContent: () => <div data-testid="editor-content">Editor Content</div>,
}))
```

### Group D: Pages (`frontend/app/`)

#### D1. `admin/users/page.tsx` — AdminUsersPage

| Test case | What to assert |
|-----------|---------------|
| Shows loading state | "Loading users..." renders initially |
| Shows error state | API fails → error message in vermillion |
| Renders user list | Users rendered with email, role, join date |
| Shows stat cards | Total Users, Admins, Viewers counts correct |
| Current user marked | Current user email has "Current user" label |
| Viewer cannot see Actions column | If current user is viewer, Actions column hidden |
| Admin's own role cannot be changed via select | Current user's role rendered as badge, not dropdown |
| Role change triggers API call | Changing dropdown → `updateUserRole` called |
| Role change on error reverts | API fails → previous state restored, error displayed |
| "About Roles" info box renders | Section with role descriptions visible |

**Mocking pattern:**
- Mock `next/navigation` for `useRouter`
- Mock `@/lib/admin-context` for `useAdminUser`
- Mock `@/lib/api` functions via `vi.stubGlobal("fetch", ...)`

#### D2. `admin/layout.tsx` — AdminLayout

| Test case | What to assert |
|-----------|---------------|
| Shows nothing while checking auth | Renders `null` initially (`checking === true`) |
| Renders content when authenticated | `fetchUser` succeeds → renders layout with sidebar, header, children |
| Redirects to login when unauthenticated | `fetchUser` rejects → `router.push("/login")` called |
| Provides user via AdminContext | Child component can access user via `useAdminUser()` |
| Does not redirect if `fetchUser` resolves after unmount | "cancelled" flag prevents redirect after cleanup |

**Key challenges:**
- `AdminLayout` uses `useRouter` → mock `next/navigation`
- `AdminLayout` uses `fetchUser` → mock via `vi.stubGlobal("fetch", ...)`
- `AdminLayout` renders `AdminSidebar` and `AdminHeader` → these are already tested separately (sidebar has test)
- The auth check in useEffect is the critical path to test

### Group E: Existing Test Gaps

#### E1. `post-card.tsx` — Duplicate date bug verification

Test that a date is rendered (but don't assert count — the bug exists, this story only adds testing infra). Verify:
- Post card renders title, excerpt, date
- Post card renders featured image when present
- Post card renders without featured image when null
- Post card calls `formatDate` for the date display
- Post card links to `/posts/{slug}`

### Complexity Assessment (for developer planning)

| Module | Test file | Complexity | Lines estimate | Notes |
|--------|-----------|------------|----------------|-------|
| B2 | `lib/__tests__/fetch-with-timeout.test.ts` | Medium | ~120 | Async timing, AbortSignal, timeout edge cases |
| B1 | `lib/__tests__/cookie.test.ts` | Low | ~80 | DOM stubbing, URL decoding |
| A1 | `components/ui/__tests__/pagination.test.tsx` | Low | ~100 | Many sub-components, mostly render tests |
| A2 | `components/ui/__tests__/table.test.tsx` | Low | ~80 | Many sub-components, render-only |
| A3 | `components/ui/__tests__/stamp.test.tsx` | Low | ~60 | Two components, render-only |
| A4 | `components/ui/__tests__/dialog.test.tsx` | Medium | ~100 | `@base-ui/react` Portal, callback testing |
| C1 | `components/__tests__/image-upload.test.tsx` | High | ~120 | FileReader mock, drag/drop events, File API |
| C2 | `components/__tests__/rich-text-editor.test.tsx` | Medium | ~80 | TipTap mock (reuse existing pattern) |
| B3 | `lib/__tests__/admin-context.test.tsx` | Low | ~50 | Context provider testing |
| D1 | `app/admin/users/__tests__/page.test.tsx` | High | ~200 | Complex interactions, role change, error revert |
| D2 | `app/admin/layout/__tests__/layout.test.tsx` | Medium | ~100 | Need to wrap in router mock, async auth check |
| E1 | `components/__tests__/post-card.test.tsx` | Low | ~80 | Already partially tested patterns exist |

**Total estimate: ~1170 lines, ~12 test files**

## Non-goals (explicitly excluded)

- **Do not** modify source code to make it testable — the source code is the contract; tests must work with the existing API
- **Do not** add end-to-end (Playwright/Cypress) tests — vitest + happy-dom only
- **Do not** test internal implementation details of `@base-ui/react` or `@tiptap/react` — mock them
- **Do not** test the admin posts pages or auth pages — they already have coverage
- **Do not** add snapshot tests (`.toMatchSnapshot()`) — they're brittle for styled components
- **Do not** add a11y assertion tests (`jest-axe` or `vitest-axe`) — focus on functional coverage
- **Do not** test server components — happy-dom is client-only, server components run in Node

## Dev Notes

### Test Architecture

**Current patterns (found in existing tests):**
- `lib/__tests__/api.test.ts` — function-level tests, mock `global.fetch` via `vi.stubGlobal`
- `components/ui/__tests__/button.test.tsx` — render + DOM assertions
- `components/__tests__/theme-toggle.test.tsx` — mock external deps (`next-themes`), test interaction
- `app/admin/posts/create/__tests__/page.test.tsx` — page-level tests with fetch + router mocks

**Key conventions to follow:**
- Test files go in `__tests__/` subdirectory adjacent to source, e.g.:
  - `frontend/components/ui/pagination.tsx` → `frontend/components/ui/__tests__/pagination.test.tsx`
  - `frontend/lib/cookie.ts` → `frontend/lib/__tests__/cookie.test.ts`
- Use `vi.stubGlobal("fetch", mockFn)` for network mocking — do NOT use `vi.mock("@/lib/api")`
- Use `vi.stubGlobal("FileReader", mockFileReader)` for file input tests
- Use `userEvent.setup()` for user interactions (not `fireEvent`)
- Use `describe` blocks per component/function, `it` blocks per test case
- Use `await waitFor(() => expect(...))` for async assertions
- Each test file's `beforeEach` must call `vi.restoreAllMocks()` and `vi.unstubAllEnvs()`

### Mock Patterns

**For FileReader (ImageUpload tests):**
```tsx
class MockFileReader {
  onload: ((e: { target: { result: string } }) => void) | null = null
  readAsDataURL(_file: File) {
    this.onload?.({ target: { result: "data:image/png;base64,mock" } })
  }
}
vi.stubGlobal("FileReader", MockFileReader as unknown as typeof FileReader)
```

**For URL.createObjectURL (ImageUpload tests):**
```tsx
vi.stubGlobal("URL", { createObjectURL: vi.fn(() => "blob:mock") })
```

**For AbortSignal/timeout (fetch-with-timeout tests):**
Use `vi.useFakeTimers()` + `vi.advanceTimersByTime()` for timeout testing:
```tsx
vi.useFakeTimers()
const fetchPromise = fetchWithTimeout("http://test.com", {}, 100)
vi.advanceTimersByTime(100)
await expect(fetchPromise).rejects.toThrow(TimeoutError)
vi.useRealTimers()
```

**For document.cookie (cookie tests):**
```tsx
Object.defineProperty(document, "cookie", {
  value: "XSRF-TOKEN=abc123",
  writable: true,
})
```

### `admin-context.test.tsx` — Dead-simple pattern
```tsx
import { render, screen } from "@testing-library/react"
import { AdminContext, useAdminUser } from "@/lib/admin-context"

function TestConsumer() {
  const user = useAdminUser()
  return <div>{user ? user.email : "no user"}</div>
}

describe("AdminContext", () => {
  it("provides user to children", () => {
    render(
      <AdminContext value={{ user: { id: 1, email: "admin@test.com", role: "admin", created_at: "2026-01-01" } }}>
        <TestConsumer />
      </AdminContext>
    )
    expect(screen.getByText("admin@test.com")).toBeInTheDocument()
  })
})
```

### `admin/layout.tsx` — Auth guard tests are the most valuable

The admin layout's auth guard (lines 19-28) is the most critical behavior to test. It's also the trickiest because it uses `useRouter` and `fetchUser`. Pattern:

```tsx
import { render, screen, waitFor } from "@testing-library/react"
import { describe, it, expect, vi, beforeEach } from "vitest"

const mockPush = vi.fn()

vi.mock("next/navigation", () => ({
  useRouter: vi.fn(() => ({ push: mockPush })),
}))

// Mock fetchUser by stubbing global fetch
describe("AdminLayout - Auth Guard", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("renders null while checking auth", () => {
    vi.stubGlobal("fetch", vi.fn(() => new Promise(() => {}))) // never resolves
    const { container } = render(<AdminLayout>content</AdminLayout>)
    expect(container.innerHTML).toBe("")
  })

  it("renders children when authenticated", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve({ data: { id: 1, email: "a@b.com", role: "admin", created_at: "2026-01-01" } }),
    }))
    render(<AdminLayout><div>protected content</div></AdminLayout>)
    await waitFor(() => expect(screen.getByText("protected content")).toBeInTheDocument())
  })

  it("redirects to /login when not authenticated", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Not authenticated")))
    render(<AdminLayout>content</AdminLayout>)
    await waitFor(() => expect(mockPush).toHaveBeenCalledWith("/login"))
  })
})
```

### `post-card.test.tsx` — Expand existing tests

The existing `post-card.test.tsx` may already exist at `components/__tests__/post-card.test.tsx`. **Check before creating.** If it exists, add missing test cases for:
- Featured image rendering (with and without image)
- Empty/null excerpt handling
- Slug link generation
- Hover state classes (not CSS assertions, just class presence)

## Anti-patterns to Avoid

- **Do not** test `@base-ui/react` dialog open/close animation or portal behavior — it's a library detail
- **Do not** test TipTap's internal editor state — only test that toolbar buttons render and click handlers are wired
- **Do not** test actual file reading in ImageUpload — mock `FileReader` and test the state transitions
- **Do not** add `@testing-library/jest-dom` matchers that aren't already available (jest-dom/vitest is already set up in `lib/test-setup.ts`)
- **Do not** test implementation details like internal `useState` values — test rendered output and callbacks
- **Do not** create shared test utilities in a separate file — keep each test file self-contained (existing convention)
- **Do not** assert on class names from Tailwind unless they're functional (e.g., `rounded-full` for HankoSeal) — the classes are implementation details that could change
- **Do not** use `screen.debug()` in committed tests — it's a debugging tool only

## Files to Create (12 new files)

| File | Module tested |
|------|---------------|
| `frontend/lib/__tests__/fetch-with-timeout.test.ts` | `fetchWithTimeout`, `TimeoutError` |
| `frontend/lib/__tests__/cookie.test.ts` | `getCookie`, `withXsrfToken` |
| `frontend/lib/__tests__/admin-context.test.tsx` | `AdminContext`, `useAdminUser` |
| `frontend/components/ui/__tests__/pagination.test.tsx` | Pagination components |
| `frontend/components/ui/__tests__/table.test.tsx` | Table components |
| `frontend/components/ui/__tests__/stamp.test.tsx` | `Stamp`, `HankoSeal` |
| `frontend/components/ui/__tests__/dialog.test.tsx` | `DeleteDialogContent` |
| `frontend/components/__tests__/image-upload.test.tsx` | `ImageUpload` |
| `frontend/components/__tests__/rich-text-editor.test.tsx` | `RichTextEditor` |
| `frontend/app/admin/users/__tests__/page.test.tsx` | `AdminUsersPage` |
| `frontend/app/admin/layout.test.tsx` | `AdminLayout` (auth guard) |
| `frontend/components/__tests__/post-card.test.tsx` | `PostCard` |

## Source References

- [Test pattern: `frontend/components/ui/__tests__/button.test.tsx`](C:\Users\Admin\Desktop\project\amt_v3\frontend\components\ui\__tests__\button.test.tsx) — Simple render + className test
- [Test pattern: `frontend/components/__tests__/theme-toggle.test.tsx`](C:\Users\Admin\Desktop\project\amt_v3\frontend\components\__tests__\theme-toggle.test.tsx) — Mock external deps + interaction test
- [Test pattern: `frontend/lib/__tests__/api.test.ts`](C:\Users\Admin\Desktop\project\amt_v3\frontend\lib\__tests__\api.test.ts) — Function-level tests with fetch mock
- [Test pattern: `frontend/app/admin/posts/create/__tests__/page.test.tsx`](C:\Users\Admin\Desktop\project\amt_v3\frontend\app\admin\posts\create\__tests__\page.test.tsx) — Page-level tests with router + fetch mocks
- [Test pattern: `frontend/app/admin/posts/[id]/edit/__tests__/page.test.tsx`](C:\Users\Admin\Desktop\project\amt_v3\frontend\app\admin\posts\[id]\edit\__tests__\page.test.tsx) — Edit page with pre-populated data + validation errors
- [Source: `frontend/lib/test-setup.ts`](C:\Users\Admin\Desktop\project\amt_v3\frontend\lib\test-setup.ts) — Test setup file, imports jest-dom matchers
- [Source: `frontend/components/ui/pagination.tsx`](C:\Users\Admin\Desktop\project\amt_v3\frontend\components\ui\pagination.tsx) — Pagination component source
- [Source: `frontend/components/ui/table.tsx`](C:\Users\Admin\Desktop\project\amt_v3\frontend\components\ui\table.tsx) — Table component source
- [Source: `frontend/components/ui/stamp.tsx`](C:\Users\Admin\Desktop\project\amt_v3\frontend\components\ui\stamp.tsx) — Stamp/HankoSeal source
- [Source: `frontend/components/ui/dialog.tsx`](C:\Users\Admin\Desktop\project\amt_v3\frontend\components\ui\dialog.tsx) — Dialog/DeleteDialogContent source
- [Source: `frontend/components/image-upload.tsx`](C:\Users\Admin\Desktop\project\amt_v3\frontend\components\image-upload.tsx) — ImageUpload source
- [Source: `frontend/components/rich-text-editor.tsx`](C:\Users\Admin\Desktop\project\amt_v3\frontend\components\rich-text-editor.tsx) — RichTextEditor source
- [Source: `frontend/lib/admin-context.tsx`](C:\Users\Admin\Desktop\project\amt_v3\frontend\lib\admin-context.tsx) — AdminContext source
- [Source: `frontend/lib/cookie.ts`](C:\Users\Admin\Desktop\project\amt_v3\frontend\lib\cookie.ts) — Cookie utilities source
- [Source: `frontend/lib/fetch-with-timeout.ts`](C:\Users\Admin\Desktop\project\amt_v3\frontend\lib\fetch-with-timeout.ts) — fetchWithTimeout source
- [Source: `frontend/app/admin/layout.tsx`](C:\Users\Admin\Desktop\project\amt_v3\frontend\app\admin\layout.tsx) — Admin layout (auth guard) source
- [Source: `frontend/app/admin/users/page.tsx`](C:\Users\Admin\Desktop\project\amt_v3\frontend\app\admin\users\page.tsx) — Admin users page source

## Previous Story Intelligence (Story 4.4)

- **Pattern established:** Epic 4 stories are small, self-contained. Each commit touches only relevant files.
- **4.4 created:** `_auth-check.tsx` + updated `(auth)/layout.tsx` — minimal footprint, 1 new + 1 modified file
- **This story is different:** 12 new test files, 0 source file modifications (tests only, no source changes)
- **Key lesson from 4.3 code review:** The `cancelled` flag pattern in `useEffect` cleanup prevents state updates after unmount. When testing components with `useEffect`, ensure mocks resolve after component unmount to verify cleanup.
- **Key lesson from 4.2:** `vi.stubGlobal("fetch", ...)` is the preferred mocking approach (consistent across all existing tests). Do NOT use `vi.mock()` for API functions.

## Git Intelligence

**Recent Epic 4 commits:**
1. `c2781b2` — feat: implement story 4.4 - login redirect for authenticated users
2. `d05ad10` — chore: mark story 4.3 as done
3. `ceee37d` — fix: address code review findings - TimeoutError, pre-aborted signal check, tests
4. `b5db083` — feat: implement story 4.3 - admin posts loading bug fix (fetch timeout, API URL alignment, admin context)
5. `c468433` — feat: implement story 4.2 - login page mockup fidelity fixes

**Pattern:** Epic 4 commits follow a consistent convention: `feat: implement story X.Y - description` for features, `fix:` for code review fixes, `chore:` for status updates.

**Test suite:** Current frontend test count (from existing 15 test files) should be verified before and after. Run `cd frontend && npm test` to get current test count.

## Dev Agent Record

### Agent Model Used

deepseek-v4-flash via BMad create-story workflow

### Debug Log References

1. `frontend/components/__tests__/admin-sidebar.test.tsx` — existing sidebar test for reference on component testing pattern
2. `frontend/components/__tests__/post-card.test.tsx` — check if exists before creating (may already have basic tests)
3. `frontend/lib/__tests__/auth.test.ts` — existing auth test for function-level test patterns
4. `frontend/lib/__tests__/utils.test.ts` — existing utils test for simple function test patterns
5. `frontend/vitest.config.ts` — Vitest configuration (verify environment is happy-dom)

### Completion Notes List

- Story created under Epic 4 (Bug Fixes & Hardening)
- Scope: Add comprehensive test coverage for 12 untested modules/components
- No source code modifications needed — pure test additions
- Total estimated: ~1170 lines across 12 test files
- Follows existing test patterns: `vi.stubGlobal("fetch")`, `@testing-library/react`, `userEvent`
- Uses established mock patterns for TipTap, next/navigation, FileReader
- Each test file is self-contained with its own `beforeEach` cleanup

### File List

- `stories/4-5-frontend-test-coverage.md` — this story
- `stories/sprint-status.yaml` — updated with story status
