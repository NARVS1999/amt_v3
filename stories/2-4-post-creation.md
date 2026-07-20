## Parent

Epic 2 — Admin Content & User Management (docs/epics.md#L164-L183)

## What to build

Build the post creation flow. Create `StorePostRequest` (title required, max 255 chars; body required; featured_image optional, image, max 5MB, MIME validation). Add `store` action to `AdminPostController`. Create the create post page (`/admin/posts/create`) with a form: title input, rich text body area (Bold, Italic, H1, H2, List, Link toolbar), image upload with drag-drop area and preview. Slug auto-generated from title. Post saved as `draft` by default. Validation errors display inline. Images upload to `storage/app/public/posts/`.

## Acceptance criteria

- [ ] `POST /api/admin/posts` creates a post as draft; validates title (required, max 255), body (required), featured_image (optional, image, max 5MB)
- [ ] Create post form renders with title, rich text body, and image upload fields
- [ ] Rich text toolbar includes Bold, Italic, H1, H2, List, Link buttons
- [ ] Image upload supports click-to-browse and drag-drop with preview
- [ ] Slug is auto-generated from title
- [ ] Validation errors display inline
- [ ] Successful creation redirects to admin post list

## Blocked by

- stories/2-3-admin-post-dashboard.md (admin layout + dashboard page)
- stories/1-3-design-system-components.md (Button, Input, Dialog components)
