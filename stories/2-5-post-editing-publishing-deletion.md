## Parent

Epic 2 — Admin Content & User Management (docs/epics.md#L164-L183)

## What to build

Build post editing, publishing/unpublishing, and deletion flows. Create `UpdatePostRequest` and add `update`, `destroy`, and `publish` (toggle status) actions to `AdminPostController`. Edit page (`/admin/posts/[id]/edit`) pre-populates with existing data using the same form from story 2-4. Publish/unpublish is a dashboard toggle that immediately changes status. Delete shows a confirmation modal styled as a stamp (vermillion border, -3deg rotation, warning message per UX-DR11) with cancel/confirm. Delete removes the post and its featured image.

## Acceptance criteria

- [ ] `PUT /api/admin/posts/{id}` updates title, body, and featured_image; same validation as creation
- [ ] `PATCH /api/admin/posts/{id}/publish` toggles post between draft and published
- [ ] `DELETE /api/admin/posts/{id}` permanently deletes post and its featured image
- [ ] Edit form pre-populates with existing data and submits to update endpoint
- [ ] Publish/unpublish button in dashboard toggles without page reload
- [ ] Delete confirmation modal shows stamp-styled dialog with cancel/confirm
- [ ] Editing a published post keeps it published; editing a draft keeps it draft

## Blocked by

- stories/2-4-post-creation.md (post form component, image upload infrastructure)
- stories/1-3-design-system-components.md (Dialog component, delete modal styling)
