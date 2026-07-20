## Parent

Epic 2 — Admin Content & User Management (docs/epics.md#L164-L183)

## What to build

Build post editing, publishing/unpublishing, and deletion flows. Create `UpdatePostRequest` and add `update`, `destroy`, and `publish` (toggle status) actions to `AdminPostController`. Edit page (`/admin/posts/[id]/edit`) pre-populates with existing data using the same form from story 2-4. Current featured image displayed with "Replace image" option. Publish/unpublish is a dashboard toggle that immediately changes status (no page reload — client-side update). Delete shows a confirmation modal with vermillion "WARNING" stamp at top, "Delete Post" heading (display-sm), post title in vermillion (display-sm), warning message "This action cannot be undone. The post and its featured image will be permanently removed." Two buttons: "Cancel" (btn-secondary) and "Delete" (btn-vermillion). Modal closes via: Cancel button, backdrop click, or Escape key. Focus trapped within modal while open. On confirm delete, modal closes and redirects to admin posts list.

Editing a published post keeps it published; editing a draft keeps it draft. Delete permanently removes the post and its featured image file from storage.

## Acceptance criteria

- [ ] `PUT /api/admin/posts/{id}` updates title, body, and featured_image; same validation as creation
- [ ] `PATCH /api/admin/posts/{id}/publish` toggles post between draft and published
- [ ] `DELETE /api/admin/posts/{id}` permanently deletes post and its featured image
- [ ] Edit form pre-populates with existing data and submits to update endpoint
- [ ] Current featured image displayed with "Replace image" option below it
- [ ] Publish/unpublish button in dashboard toggles without page reload
- [ ] Delete confirmation modal: vermillion "WARNING" stamp, "Delete Post" heading, post title in vermillion, warning message, Cancel+Delete buttons
- [ ] Modal closes via Cancel, backdrop click, or Escape (no X button — per DESIGN.md)
- [ ] Focus trapped within modal while open
- [ ] Editing a published post keeps it published; editing a draft keeps it draft
- [ ] Updated_at timestamp updates on edit

## References

- **Epics**: FR-5 (edit post), FR-6 (delete post), FR-7 (publish/unpublish), UX-DR11 (delete confirmation modal design), UX-DR23 (modal focus trap)
- **PRD**: FR-5 (edit — pre-populate, update), FR-6 (delete — confirmation dialog, remove post+image, redirect), FR-7 (publish/unpublish toggle)
- **DESIGN.md**: Delete Confirmation Modal (semi-transparent ink backdrop 50%, paper container 2px rule border, vermillion WARNING stamp, display-sm title, body-md message, post title in vermillion display-sm, Cancel btn-secondary, Delete btn-vermillion, max-w-md, p-6/p-8, close via Cancel/backdrop/Escape, focus trap, NO X button)
- **EXPERIENCE.md**: Delete flow (triggered by Delete button, modal with stamp, post title in vermillion, warning message, Cancel/Delete buttons), Publish/unpublish immediate status change
- **ARCHITECTURE.md**: AD-4 (PUT /api/admin/posts/{id}, DELETE /api/admin/posts/{id}, PATCH /api/admin/posts/{id}/publish), AD-6 (UpdatePostRequest)

## Blocked by

- stories/2-4-post-creation.md (post form component, image upload infrastructure)
- stories/1-3-design-system-components.md (Dialog component, delete modal styling)
