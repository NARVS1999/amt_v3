# Story 4.6: Post Edit Page Body Empty & Image Save Fix

Status: ready-for-dev

## Story

As an admin user,
I want to edit a post and see its existing content in the rich text editor,
and I want to save images when updating a post,
so that I can successfully edit and publish posts with featured images.

## Acceptance Criteria

1. Edit page at `/admin/posts/[id]/edit` pre-populates the TipTap rich text editor with the post's existing body content — not an empty editor
2. Edit page saves changes (including body) successfully when clicking "Update Draft" or "Update & Keep Published"
3. Edit page saves a newly selected featured image file successfully
4. If the API returns a non-field error (e.g., 404, 500), the page shows a generic error message instead of silently swallowing it
5. Replacing an existing featured image works: old image is deleted from storage, new image is saved
6. All existing frontend tests pass: `cd frontend && npm run lint && npx tsc --noEmit && npm test && npx next build`
7. All existing backend tests pass: `cd backend && php vendor/bin/phpunit`

## List of Root Causes

### Bug 1: TipTap editor body empty on edit page

**File:** `frontend/components/rich-text-editor.tsx:19-43`

The TipTap `useEditor` hook reads the `content` option **only once** on initial editor creation. Subsequent changes to the `content` prop are ignored because TipTap treats the editor instance as an uncontrolled component after mount.

The edit page (`frontend/app/admin/posts/[id]/edit/page.tsx:30-52`) fetches post data asynchronously:

```typescript
useEffect(() => {
    async function load() {
        const post = await fetchAdminPost(numericId, abortController.signal)
        setTitle(post.title)
        setBody(post.body)       // body set AFTER editor already mounted
        // ...
    }
    load()
}, [id])
```

The page does have an early return for `loading` state (line 113-115), but there's a timing issue: when React renders the form after loading completes, `body` has the correct value, yet TipTap's `useEditor` may mount with stale initial content depending on React 18/19 Strict Mode behavior or concurrent rendering.

**Title works because** `<Input value={title} />` is a standard controlled component — React re-renders the DOM whenever `title` state changes. The RichTextEditor wraps a TipTap instance that initializes once and does not re-read its `content` prop on re-render.

**Create page works because** `create/page.tsx:16` uses `useState("<p></p>")` — initial state is non-empty HTML, so the editor always starts with content.

**Fix:** Add a `useEffect` inside `RichTextEditor` that watches the `content` prop and calls `editor.commands.setContent(content, false)` when content changes after initial mount. Also add `key={id}` on the edit page to force remount when navigating between posts.

### Bug 2: Image save fails silently

**File:** `frontend/lib/api.ts:136-161` (`updatePost`)

The `updatePost` function sends the update request using `_method=PUT` spoofing with FormData:

```typescript
formData.append("_method", "PUT")
const res = await fetchWithTimeout(`${apiUrl}/api/admin/posts/${id}`, {
    method: "POST",
    body: formData,
    // ...
})
```

The backend route (`backend/routes/api.php:31`) only defines:
```php
Route::put('/posts/{id}', [AdminPostController::class, 'update'])->whereNumber('id');
```

Laravel's `_method` spoofing is known to be fragile with multipart/form-data (FormData). In certain PHP configurations, the `_method` parameter is not read correctly from `$_POST` when the content type is `multipart/form-data`. When spoofing fails:
- The request stays as `POST /api/admin/posts/{id}` 
- This route does NOT exist (only `PUT` is defined)
- The server returns a **404**
- The edit page's catch block checks for `"errors" in err` but the 404 response `{ message: "Not found." }` has no `errors` field
- **The error is silently swallowed** — user sees no feedback, the save button just re-enables

**Fix:** Add a `Route::post('/posts/{id}', ...)` alongside the existing PUT route, and remove `_method=PUT` from the frontend (send as `method: "POST"` directly).

**Additional issue in error handling:** The edit page (`edit/page.tsx:69-76`) only displays field-level errors:
```typescript
if (err && typeof err === "object" && "errors" in err) {
    setErrors((err as { errors: Record<string, string[]> }).errors)
}
```
Any error response without an `errors` field (404, 500, network error) is silently ignored. Add a fallback that sets a generic error message.

## Tasks / Subtasks

### Bug 1: Editor body empty
- [ ] Fix TipTap content syncing (AC: 1)
  - [ ] In `frontend/components/rich-text-editor.tsx`: Add `useEffect` that watches `content` prop and calls `editor.commands.setContent(content, false)` when content changes after initial mount. Use `useRef` to track whether the content is being set for the first time vs an update.
  - [ ] In `frontend/app/admin/posts/[id]/edit/page.tsx`: Add `key={id}` to `<RichTextEditor>` to force clean remount
- [ ] Verify (AC: 1, 2)
  - [ ] Navigate to edit page for a post with body content — verify editor shows the content
  - [ ] Navigate between different posts — verify each shows its own content
  - [ ] Verify body saves correctly on update
  - [ ] Test in dev mode (Strict Mode double-mounting)
  - [ ] Run existing frontend tests

### Bug 2: Image save fails
- [ ] Fix backend route to accept POST for updates (AC: 3, 4)
  - [ ] In `backend/routes/api.php`: Add `Route::post('/posts/{id}', [AdminPostController::class, 'update'])->whereNumber('id');` alongside the existing PUT route
- [ ] Fix frontend update method (AC: 3, 4)
  - [ ] In `frontend/lib/api.ts:144`: Remove `formData.append("_method", "PUT")`
  - [ ] In `frontend/lib/api.ts:146`: Change `method: "POST"` — keep as POST, no spoofing needed since backend now accepts POST
- [ ] Fix error display on edit page (AC: 4)
  - [ ] In `frontend/app/admin/posts/[id]/edit/page.tsx:69-76`: Add fallback error message for non-field errors (e.g., `"Failed to save post. Please try again."`)
- [ ] Verify (AC: 3, 5)
  - [ ] Edit a post — save with a new featured image, verify file appears in storage and response
  - [ ] Edit a post — replace existing featured image, verify old file is deleted
  - [ ] Simulate backend error — verify generic error message appears
  - [ ] Run backend tests: `cd backend && php vendor/bin/phpunit`
  - [ ] Run frontend tests: `cd frontend && npm run lint && npx tsc --noEmit && npm test && npx next build`

## Dev Notes

### Architecture Context

- **RichTextEditor** (`frontend/components/rich-text-editor.tsx`) wraps TipTap's `useEditor` hook. It receives `content` as a prop but only uses it on editor creation. The `onUpdate` callback propagates changes back up. This is a common gotcha with TipTap — the `content` option is **not reactive** after mount.
- **Edit page** (`frontend/app/admin/posts/[id]/edit/page.tsx`) has a `loading` state that shows "Loading dispatch..." before the form renders. The early return at line 113 prevents the editor from mounting initially. After fetch completes, `body` is set and `loading` becomes false. The editor should mount with correct content, but TipTap's uncontrolled nature makes this unreliable with React 19 Strict Mode double-effects.
- **Update endpoint** (`backend/app/Http/Controllers/AdminPostController.php:54-82`) is well-tested. It handles file uploads, deletes old images, sanitizes body with `clean()`, and updates the post. The issue is purely in route matching: the frontend sends `POST` + `_method=PUT`, but this spoofing is unreliable.
- **UpdatePostRequest** (`backend/app/Http/Requests/UpdatePostRequest.php`) validates: `title` (required, string, max:255), `body` (required, string), `featured_image` (nullable, image, mimes:jpeg/png/gif/webp, max:5MB).
- **Route ordering** (`backend/routes/api.php:29-34`): The admin write routes are in a separate group with `['auth:sanctum', 'admin']` middleware. Adding a POST route for update is safe because `POST /posts` (store) and `POST /posts/{id}` (update) have different URL patterns and don't conflict.

### Files to Modify

| File | Action | Description |
|------|--------|-------------|
| `frontend/components/rich-text-editor.tsx` | UPDATE | Add `useEffect` to sync `content` prop to editor via `editor.commands.setContent()` |
| `frontend/app/admin/posts/[id]/edit/page.tsx` | UPDATE | Add `key={id}` to `<RichTextEditor>`; add fallback error display |
| `backend/routes/api.php` | UPDATE | Add `Route::post('/posts/{id}', ...)` for update |
| `frontend/lib/api.ts` | UPDATE | Remove `_method=PUT` from `updatePost`, use plain `method: "POST"` |

### Testing Notes

- **Existing edit page test** (`frontend/app/admin/posts/[id]/edit/__tests__/page.test.tsx`): May need update if error handling behavior changes (fallback error message)
- **Image upload test**: The test suite uses happy-dom which has limited file/FormData support. Image save tests are better tested manually or via backend tests.
- **Backend tests**: `AdminPostUpdateTest.php` covers the update endpoint. Adding the POST route should not break existing PUT tests — both routes call the same controller method.

### Anti-patterns to Avoid

- **Do not** add a dependency like `lodash`, `tiptap-extensions`, or a state management library
- **Do not** change the TipTap editor initialization for the create page — it works correctly
- **Do not** remove the existing `PUT` route — keep backward compatibility
- **Do not** change the controller logic — only the route registration needs updating
- **Do not** add `Content-Type` headers to FormData fetch calls — the browser sets the correct multipart boundary

### Integration with Existing Work

- Story 2.5 (`2-5-post-editing-publishing-deletion.md`) originally built the edit page and update endpoint. The `PUT` route was correct per the API design (AD-4). This story adds the `POST` route as a compatibility layer because `_method` spoofing with FormData is unreliable.
- Story 4.3 (`4-3-admin-posts-loading-bug.md`) introduced `fetchWithTimeout()` and refactored admin API calls. The `updatePost` function already uses `fetchWithTimeout` and passes an optional `AbortSignal`. This story doesn't change that pattern.
- The backend routes file was last modified in story 2.6 (`2-6-user-management.md`) when user management routes were added.

### Git Intelligence

Last 5 commits:
1. `c468433` — feat: implement story 4.2 (login page mockup fidelity fixes)
2. `7909968` — feat: implement story 4.1 (login bug fix)
3. `67bf58e` — feat: implement story 3.1 (design alignment prototype mockup fidelity)
4. `ebfc8c7` — feat: implement story 2.6 (user management / "Press Corps")
5. `48a1078` — feat: implement story 2.5 (post editing, publishing, and deletion)

Commit `48a1078` (story 2.5) is the most relevant — it originally created the edit page, update route, and controller. The POST route addition is a minimal delta.

## Dev Agent Record

### Agent Model Used

deepseek-v4-flash via BMad create-story workflow

### Root Cause References

1. `frontend/components/rich-text-editor.tsx:19` — TipTap `useEditor` `content` option is not reactive
2. `backend/routes/api.php:31` — Only `PUT /posts/{id}` exists, no `POST` route for update
3. `frontend/lib/api.ts:144` — `_method=PUT` spoofing with FormData is unreliable
4. `frontend/app/admin/posts/[id]/edit/page.tsx:69-76` — Error handling silently swallows non-field errors
5. `frontend/app/admin/posts/create/page.tsx:16` — Create page uses `useState("<p></p>")` which avoids the empty-editor issue on creation

### Completion Notes List

- Story created under Epic 4 (Bug Fixes & Hardening) as 4.6
- Two independent bugs identified with different root causes: TipTap content reactivity and HTTP method spoofing
- Backend change is minimal: one additional route line
- Frontend changes are contained to 3 files: `rich-text-editor.tsx`, `edit/page.tsx`, and `api.ts`
- Error handling improvement prevents silent failures on subsequent API issues

### File List

- `stories/4-6-post-edit-save-bugs.md` — this story
- `stories/sprint-status.yaml` — updated with story status
