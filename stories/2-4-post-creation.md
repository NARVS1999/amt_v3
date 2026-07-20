## Parent

Epic 2 — Admin Content & User Management (docs/epics.md#L164-L183)

## What to build

Build the post creation flow. Create `StorePostRequest` (title required, max 255 chars; body required; featured_image optional, image, max 5MB, MIME validation). Add `store` action to `AdminPostController`. Create the create post page (`/admin/posts/create`) with a form: title input, rich text body area (Bold, Italic, H1, H2, List, Link toolbar using TipTap), image upload with drag-drop area and preview. Slug auto-generated from title. Post saved as `draft` by default. Two action buttons: "Save as Draft" (btn-primary, ink fill) and "Save & Publish" (btn-vermillion). Validation errors display inline in vermillion text below the field, field border turns vermillion. Images upload to `storage/app/public/posts/` with unique filename. Body content sanitized with HTMLPurifier to prevent XSS.

Image upload area: dashed border, click to open file picker, after selection shows filename with "Remove" option. MIME validation: jpeg, png, gif, webp. Size limit: 5MB.

## Acceptance criteria

- [ ] `POST /api/admin/posts` creates a post as draft; validates title (required, max 255), body (required), featured_image (optional, image, max 5MB)
- [ ] Create post form renders with title, rich text body, and image upload fields
- [ ] Rich text toolbar includes Bold, Italic, H1, H2, List, Link buttons
- [ ] Image upload supports click-to-browse and drag-drop with preview and "Remove" option
- [ ] Slug is auto-generated from title server-side
- [ ] Validation errors display inline, field border turns vermillion
- [ ] Two action buttons: "Save as Draft" (btn-primary) and "Save & Publish" (btn-vermillion)
- [ ] Successful creation redirects to admin post list
- [ ] Body HTML is sanitized on save (XSS prevention)
- [ ] Image stored at /storage/posts/{unique-filename} with MIME+size validation

## References

- **Epics**: FR-4 (create post), UX-DR16 (image upload drag-drop), UX-DR17 (rich text toolbar), UX-DR22 (screen reader support)
- **PRD**: FR-4 (create post — title required, body required, image optional, default draft, validation), NFR-3 (XSS prevention, input sanitization)
- **DESIGN.md**: Buttons (btn-primary=ink for "Save as Draft", btn-vermillion for "Save & Publish"), Inputs (newspaper styling, focus=vermillion border), Validation (vermillion text, vermillion field border)
- **EXPERIENCE.md**: Rich text toolbar (Bold, Italic, H1, H2, List, Link), Image upload (dashed border, filename+Remove, in edit mode shows current image+Replace), "Save as Draft" / "Save & Publish" terminology, Form validation (vermillion text below field)
- **ARCHITECTURE.md**: AD-4 (POST /api/admin/posts), AD-6 (StorePostRequest, storage/app/public/posts/), AD-3 (database schema for posts), AD-11 (XSS sanitization, file upload validation)

## Blocked by

- stories/2-3-admin-post-dashboard.md (admin layout + dashboard page)
- stories/1-3-design-system-components.md (Button, Input, Dialog components)
