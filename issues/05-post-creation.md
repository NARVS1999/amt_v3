## What to build

Create the new post form page at `/admin/posts/create`. Admin users can fill in a title, body content (via rich text editor), and optionally upload a featured image. Posts are saved as draft by default.

This slice cuts through:
- Backend: `POST /api/admin/posts` with validation, image upload to storage, Form Request classes
- Frontend: `admin/posts/create/page.tsx`, `components/post-form.tsx`, rich text editor (TipTap), image upload with drag-drop
- Tests: form validation, image upload, creation flow, admin-only access

## Acceptance criteria

- [ ] "New Post" button on admin dashboard navigates to `/admin/posts/create`
- [ ] Form has: title input (required, max 255), body rich text editor (required), featured image upload (optional)
- [ ] Title uses Input component with newspaper styling
- [ ] Body uses a lightweight WYSIWYG editor (TipTap) with toolbar: Bold, Italic, H1, H2, List, Link
- [ ] Image upload area shows dashed border with click-to-upload and drag-drop support
- [ ] After image selection, area shows filename with "Remove" option
- [ ] Image upload validates MIME type (jpeg, png, gif, webp) and size (max 5MB)
- [ ] Two action buttons: "Save as Draft" (btn-primary, ink fill) and "Save & Publish" (btn-vermillion)
- [ ] "Save as Draft" creates post with status "draft", redirects to admin posts list
- [ ] "Save & Publish" creates post with status "published", redirects to admin posts list
- [ ] Validation errors appear below the field in vermillion text; field border turns vermillion
- [ ] Title is stored as string; slug is auto-generated from title server-side
- [ ] Body is stored as sanitized HTML (HTMLPurifier)
- [ ] Featured image stored at `/storage/posts/{unique-filename}`
- [ ] Non-admin users cannot access the create form (redirect or HTTP 403)
- [ ] Backend: `POST /api/admin/posts` validates title required, body required, image optional
- [ ] Backend: `StorePostRequest` Form Request class with validation rules
- [ ] Backend: returns 201 with post data on success, 422 with errors on validation failure

## Blocked by

Issue #04 — Admin Shell with Dashboard (need admin layout and auth)
