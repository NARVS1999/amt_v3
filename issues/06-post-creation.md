## Parent

Epic 2 — Admin Content & User Management (`docs/epics.md#L164-L185`)

## What to build

Build the create post page at `/admin/posts/create` where admin users can create new content. The form has three fields: title (text input, required, max 255 chars), body (rich text/WYSIWYG editor, required), and featured image (file upload, optional, with drag-drop area and preview). The rich text editor toolbar includes Bold, Italic, H1, H2, List, and Link controls.

When the admin fills in the title, the slug is auto-generated from the title (URL-friendly). The post saves as "draft" by default. Two submit buttons: "Save as Draft" (primary) and "Save & Publish" (vermillion). On submit, the form posts to `POST /api/admin/posts` and redirects to the admin post list on success. Validation errors appear inline below the invalid field.

On the backend, create `POST /api/admin/posts` endpoint with `StorePostRequest` for validation. The endpoint accepts title, body (sanitized HTML), featured_image (file, max 5MB, MIME-validated). Slug is auto-generated from the title. Image is stored in `/storage/app/public/posts/` with a unique filename. Only admin role users can access this endpoint (HTTP 403 for viewers).

## Acceptance criteria

- [ ] `/admin/posts/create` renders form with title (required), body/rich text (required), featured image (optional)
- [ ] Rich text editor toolbar includes Bold, Italic, H1, H2, List, Link
- [ ] Featured image upload shows dashed border area before selection, filename + "Remove" after selection
- [ ] Slug is auto-generated from title (URL-friendly, editable)
- [ ] "Save as Draft" button saves with status="draft"; "Save & Publish" saves with status="published"
- [ ] Validation errors appear inline in vermillion text below the invalid field
- [ ] Successful creation redirects to `/admin/posts`
- [ ] `POST /api/admin/posts` validates input, sanitizes HTML, stores image, creates post
- [ ] Image upload validates MIME type (JPEG, PNG, WebP, GIF) and size (max 5MB)
- [ ] Image stored at `/storage/app/public/posts/{unique_filename}`
- [ ] Viewer role users get HTTP 403 when accessing the create page or endpoint
- [ ] All form inputs use the newspaper-styled design tokens and respect dark/light mode

## Blocked by

- 05-admin-post-dashboard.md (issues/05-admin-post-dashboard.md)
