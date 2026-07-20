## Parent

Epic 2 — Admin Content & User Management (`docs/epics.md#L164-L185`)

## What to build

Build three post management features that complete the admin post workflow:

**Edit Post** (`/admin/posts/{id}/edit`): Pre-populated form with existing post data (title, body, featured image). The current image is displayed with a "Replace image" option. Editing a published post keeps it published; editing a draft keeps it draft. Updates `updated_at` timestamp. On submit, PUTs to `PUT /api/admin/posts/{id}` and redirects to the post list.

**Publish/Unpublish**: Toggle button in the post table and edit page. "Publish" on a draft changes status to "published"; "Unpublish" on a published post changes to "draft". Changes take effect immediately via `PATCH /api/admin/posts/{id}/publish`. Published posts appear on the landing page within 1 second.

**Delete Post**: "Delete" button triggers a centered confirmation modal with vermillion "WARNING" stamp, "Delete Post" heading, post title in vermillion, and message "This action cannot be undone. The post and its featured image will be permanently removed." Two buttons: "Cancel" (secondary) and "Delete" (vermillion). Modal closes via Cancel, backdrop click, or Escape key. Focus is trapped while open. On confirm, DELETEs via `DELETE /api/admin/posts/{id}`, removes the featured image from storage, and redirects to the post list.

On the backend, create three endpoints: `PUT /api/admin/posts/{id}` (update with `UpdatePostRequest` validation), `PATCH /api/admin/posts/{id}/publish` (toggle status), and `DELETE /api/admin/posts/{id}` (delete post + remove image). All require admin role.

## Acceptance criteria

- [ ] `/admin/posts/{id}/edit` pre-populates form with existing post data
- [ ] Edit form shows current featured image with "Replace image" option
- [ ] Editing a published post keeps it published; editing a draft keeps it draft
- [ ] Edit updates `updated_at` and redirects to post list
- [ ] "Publish" button on draft post changes status to "published" immediately
- [ ] "Unpublish" button on published post changes status to "draft" immediately
- [ ] Published posts appear on landing page; drafts do not
- [ ] "Delete" button triggers confirmation modal with "WARNING" stamp
- [ ] Modal closes via Cancel button, backdrop click, or Escape key
- [ ] Focus is trapped within the modal while open
- [ ] Confirming delete removes post record and featured image from storage; redirects to post list
- [ ] `PUT /api/admin/posts/{id}` validates and sanitizes input
- [ ] `PATCH /api/admin/posts/{id}/publish` toggles post status
- [ ] `DELETE /api/admin/posts/{id}` removes post and associated image file
- [ ] All actions return HTTP 403 for viewer role users
- [ ] All design uses CSS custom properties for dark/light mode

## Blocked by

- 05-admin-post-dashboard.md (issues/05-admin-post-dashboard.md)
