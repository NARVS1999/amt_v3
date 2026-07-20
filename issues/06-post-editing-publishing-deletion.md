## What to build

Implement post editing, publishing/unpublishing, and deletion. Admin users can edit existing posts, toggle their published status, or delete them permanently with a confirmation dialog.

This slice cuts through:
- Backend: `PUT /api/admin/posts/{id}`, `DELETE /api/admin/posts/{id}`, `PATCH /api/admin/posts/{id}/publish`
- Frontend: edit page pre-populated, delete modal with stamp, publish/unpublish toggle in table
- Tests: edit flow, status toggle, deletion with confirmation, permission checks

## Acceptance criteria

- [ ] "Edit" button on admin post table navigates to `/admin/posts/{id}/edit`
- [ ] Edit form pre-populates with existing post data (title, body, featured image)
- [ ] Current featured image is displayed with a "Replace image" option below it
- [ ] Submitting the edit form updates the post and redirects to admin posts list
- [ ] Editing does not change the post status (published stays published, draft stays draft)
- [ ] System updates `updated_at` timestamp on save
- [ ] "Publish" button on draft post in table changes status to "published" immediately
- [ ] "Unpublish" button on published post changes status to "draft" immediately
- [ ] Status change is reflected in the table without page redirect (client-side update)
- [ ] "Delete" button triggers a centered modal confirmation dialog
- [ ] Delete modal has: vermillion "WARNING" stamp, "Delete Post" heading (display-sm), post title in vermillion, warning message "This action cannot be undone. The post and its featured image will be permanently removed."
- [ ] Delete modal has two buttons: "Cancel" (btn-secondary) and "Delete" (btn-vermillion)
- [ ] Modal closes via: Cancel button, backdrop click, or Escape key
- [ ] Focus is trapped within the modal while open
- [ ] Confirming delete removes the post and its featured image, redirects to admin posts list
- [ ] Non-admin users cannot access edit, delete, or publish actions (HTTP 403)
- [ ] Backend: `PUT /api/admin/posts/{id}` validates and updates
- [ ] Backend: `DELETE /api/admin/posts/{id}` removes post and image file
- [ ] Backend: `PATCH /api/admin/posts/{id}/publish` toggles status between draft and published
- [ ] Backend: all three endpoints require admin role

## Blocked by

Issue #05 — Post Creation (reuses post-form, rich text editor, image upload)
