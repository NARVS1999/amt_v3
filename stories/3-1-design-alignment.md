# Story 3.1: Design Alignment — Prototype Mockup Fidelity

Status: done

## Story

As a **visitor or admin user**,
I want **every page to visually match the prototype mockups exactly**,
so that **the newspaper aesthetic is coherent and polished across the entire application**.

## Acceptance Criteria

### Global / Structural
- [ ] Top vermillion decorative bar is `h-1` (4px) on ALL pages (currently `h-px` / 1px)
- [ ] Bottom vermillion bar present on ALL pages (currently missing everywhere)
- [ ] Paper edge shadow (`aged-edge` class with `box-shadow: inset 0 0 30px rgba(0,0,0,0.05)`) applied to main content areas on public pages
- [ ] Footer includes "Sections" column with three links: "Latest Dispatches", "About the Press", "Login to Editor"
- [ ] Footer includes tech stack line: "BUILT WITH LARAVEL ・ NEXT.JS ・ MYSQL ・ TAILWIND CSS"

### Landing Page (`app/(public)/page.tsx` + `components/header.tsx` + `components/footer.tsx`)
- [ ] Header info bar added: left "REIWA 8", center "SIMPLE CMS GAZETTE", right ThemeToggle + "LOGIN →"
- [ ] Edition bar below masthead: left "Vol. 26 ・ No. 201", center "— EST. 2026 —", right current date
- [ ] Login link text changed to "LOGIN →" (uppercase with arrow)
- [ ] Lead Story section: "Breaking" label added next to Stamp
- [ ] Lead Story featured image renders real image (from post data) with `<figcaption>` in `bg-paper-dark` bar below it
- [ ] Lead Story metadata includes date + `◆` + "5 min read" (reading time calculated from body length)
- [ ] Decorative divider with diamond symbols (❖) and "Recent Dispatches" label between lead story and post grid
- [ ] Post cards display category labels (derived from post data or left as styled placeholder)
- [ ] Post cards display real featured images (not grey placeholders) with `hover:scale-105` effect
- [ ] Seigaiha wave decorative divider before pagination
- [ ] Pagination styling matches prototype: "← PREV" / page numbers / "NEXT →" text style (not chevron icons)

### Post Detail (`app/(public)/posts/[slug]/page.tsx`)
- [ ] Header back link text: "← BACK TO DISPATCHES" (uppercase)
- [ ] Category stamp badge shown above title
- [ ] Reading time "X min read" shown next to date with ◆ separator
- [ ] Featured image has figcaption in `bg-paper-dark` bar below it
- [ ] Article footer section: "Published in SimpleCMS Gazette" left + "← ALL DISPATCHES" right
- [ ] Bottom vermillion bar present

### Login (`app/(auth)/login/page.tsx`)
- [ ] Form card wrapped in `border-2 border-rule` container (prototype uses bordered card, current has no card wrapper)
- [ ] Stamp "Press Room" badge displayed above "Login" heading
- [ ] Subtitle text: "Enter your credentials to access the editor."
- [ ] Email placeholder: "editor@simplecms.com"
- [ ] "or" divider between form and register link
- [ ] Register link text: "Don't have an account? Register here"
- [ ] "← Back to Dispatches" link below form card
- [ ] Footer with copyright text visible
- [ ] Bottom vermillion bar present

### Register (`app/(auth)/register/page.tsx`)
- [ ] Stamp "New Account" badge displayed above "Register" heading
- [ ] Subtitle text: "Create your editor account to access the press room."
- [ ] Role notice box displayed: "Note: New accounts are assigned the Viewer role by default. An admin must upgrade your role to publish content."
- [ ] "or" divider between form and login link
- [ ] Login link text: "Already have an account? Login here"
- [ ] "← Back to Dispatches" link below form card
- [ ] Footer with copyright text visible
- [ ] Bottom vermillion bar present

### Admin Posts (`app/admin/posts/page.tsx`)
- [ ] Page description: "Manage your dispatches and publications." below "All Posts" heading
- [ ] Pagination with "← PREV" / page numbers / "NEXT →" text style
- [ ] Bottom vermillion bar present

### Admin Create Post (`app/admin/posts/create/page.tsx`)
- [ ] Page heading: "Create New Post" (not "New Dispatch")
- [ ] Back arrow (←) link to admin posts list
- [ ] Page description: "Draft a new dispatch for publication."
- [ ] Field label: "Post Title" (not "Headline")
- [ ] Max 255 chars hint under title field: "Maximum 255 characters"
- [ ] Cancel button/link next to Save buttons
- [ ] Upload info text: "PNG, JPG, WEBP up to 5MB"
- [ ] Each form field wrapped in bordered box (`border border-rule-light bg-paper p-4 sm:p-6`)

### Admin Edit Post (`app/admin/posts/[id]/edit/page.tsx`)
- [ ] Page heading: "Edit Post" (not "Edit Dispatch")
- [ ] Back arrow (←) link to admin posts list
- [ ] Status badge (Published/Draft) next to page heading
- [ ] Last updated timestamp: "Last updated: {date} at {time}"
- [ ] Field label: "Post Title" (not "Headline")
- [ ] "Update & Keep Published" button option
- [ ] "Unpublish" button in actions
- [ ] "Delete Post" text link at right of action bar
- [ ] Bottom vermillion bar present

### Admin Users (`app/admin/users/page.tsx`)
- [ ] Page heading: "User Management" (not "Press Corps")
- [ ] Page description: "Manage user accounts and assign roles."
- [ ] "About Roles" info box explaining Admin vs Viewer permissions
- [ ] Current user row marked as "Current user" with disabled role dropdown

## Files to Modify

### Components
- `components/header.tsx` — Add info bar, edition bar, fix login link text
- `components/footer.tsx` — Add "Sections" nav column, tech stack line
- `components/admin-header.tsx` — No changes needed for content, but verify vermillion bar
- `components/admin-sidebar.tsx` — No changes (already matches)
- `components/post-card.tsx` — Add category label, ensure real image rendering
- `components/ui/pagination.tsx` — Restyle to match prototype text-based pagination (optional: can keep shadcn but restyle)

### Pages
- `app/(public)/page.tsx` — Lead story enhancements, decorative dividers, seigaiha wave
- `app/(public)/posts/[slug]/page.tsx` — Category stamp, reading time, figcaption, article footer
- `app/(auth)/login/page.tsx` — Card wrapper, stamp, subtitle, "or" divider, back link, footer
- `app/(auth)/register/page.tsx` — Stamp, role notice, "or" divider, back link, footer
- `app/(auth)/layout.tsx` — Add bottom vermillion bar, footer to auth pages
- `app/admin/posts/page.tsx` — Page description, pagination, bottom vermillion bar
- `app/admin/posts/create/page.tsx` — Heading, back arrow, labels, hints, bordered fields
- `app/admin/posts/[id]/edit/page.tsx` — Heading, back arrow, status badge, timestamps, action buttons
- `app/admin/users/page.tsx` — Heading, description, role info box, current user indicator

### Layout
- `app/(public)/layout.tsx` — May need aged-edge class wrapper
- `app/admin/layout.tsx` — May need bottom vermillion bar
- `app/(auth)/layout.tsx` — Bottom vermillion bar, footer

### CSS
- `app/globals.css` — Add `aged-edge` utility, seigaiha wave CSS if not already via SVG in footer

## Priority Order (implement sequentially to avoid conflicts)

1. **Global/CSS foundations**: vermillion bar thickness, `aged-edge` utility, bottom bars on layouts
2. **Footer overhaul**: Sections nav + tech stack line
3. **Header overhaul**: Info bar + edition bar on public header
4. **Landing page**: Lead story enhancements, decorative dividers, post card images, pagination restyle
5. **Post detail**: Category stamp, reading time, figcaption, article footer
6. **Auth pages**: Card wrappers, stamps, dividers, back links, footers
7. **Admin posts**: Page description, pagination
8. **Admin create post**: Heading, labels, bordered fields, back arrow
9. **Admin edit post**: Heading, status badge, timestamps, action buttons
10. **Admin users**: Heading, role info box

## Dev Notes

### Architecture Compliance
- All changes are **frontend-only** — no backend API changes needed
- No database migrations required
- No new routes or pages needed
- The prototype mockups are the source of truth: `docs/prds/prd-simple-cms-2026-07-20/mockups/`
- CSS variable system in `globals.css` already matches prototype — reuse existing `--paper`, `--ink`, `--vermillion`, etc.
- All typography utilities (`text-display-lg`, `text-display-md`, `text-label-caps`, etc.) already defined — reuse them

### Prototype References (Source of Truth)
| Page | Prototype File |
|------|---------------|
| Landing | `docs/prds/prd-simple-cms-2026-07-20/mockups/index.html` |
| Post Detail | `docs/prds/prd-simple-cms-2026-07-20/mockups/post-detail.html` |
| Login | `docs/prds/prd-simple-cms-2026-07-20/mockups/login.html` |
| Register | `docs/prds/prd-simple-cms-2026-07-20/mockups/register.html` |
| Admin Posts | `docs/prds/prd-simple-cms-2026-07-20/mockups/admin-posts.html` |
| Admin Create | `docs/prds/prd-simple-cms-2026-07-20/mockups/admin-post-create.html` |
| Admin Edit | `docs/prds/prd-simple-cms-2026-07-20/mockups/admin-post-edit.html` |
| Admin Users | `docs/prds/prd-simple-cms-2026-07-20/mockups/admin-users.html` |
| Shared CSS | `docs/prds/prd-simple-cms-2026-07-20/mockups/shared.css` |

### Design Tokens (from `docs/ux-designs/ux-simplecms-2026-07-20/DESIGN.md`)
- Vermillion bars: `h-1 bg-vermillion` at top, `h-1 bg-vermillion` at bottom of every page
- `aged-edge`: `box-shadow: inset 0 0 30px rgba(0,0,0,0.05)` light, `0.2` opacity dark
- Footer seigaiha: Already implemented as SVG in `components/footer.tsx` — keep that
- Paper texture: Already implemented in `globals.css` via SVG turbulence — keep that
- All corner radii: `rounded-sm` (2px) throughout

### Reading Time Calculation
```ts
function readingTime(body: string): string {
  const wordsPerMinute = 200
  const text = body.replace(/<[^>]*>/g, '')
  const wordCount = text.split(/\s+/).filter(Boolean).length
  const minutes = Math.max(1, Math.ceil(wordCount / wordsPerMinute))
  return `${minutes} min read`
}
```

### Microcopy Reference (from `docs/ux-designs/ux-simplecms-2026-07-20/EXPERIENCE.md`)
| Use | Don't Use |
|-----|-----------|
| "Create New Post" | "New Dispatch" |
| "Edit Post" | "Edit Dispatch" |
| "Post Title" | "Headline" |
| "User Management" | "Press Corps" |
| "LOGIN →" | "Login" |
| "← BACK TO DISPATCHES" | "← Back to Dispatches" |
| "← Back to Dispatches" (auth pages) | (missing) |
| "Enter your credentials to access the editor." | "Sign in to manage your dispatches" |
| "Create your editor account to access the press room." | "Join the press room" |

### Previous Story Intelligence
- **Story 2.4 (Post Creation)**: Rich text editor uses Tiptap (`@tiptap/react`) with StarterKit. Image upload component handles drag-drop + preview. Form uses `FormData` for file upload.
- **Story 2.5 (Post Editing)**: Edit page fetches post by ID, pre-populates form, uses `ImageUpload` component. Delete dialog uses `@base-ui/react/dialog` with `DeleteDialogContent`.
- **Story 2.6 (User Management)**: Users page uses client-side fetch, `StatCard` component pattern, inline `select` for role changes.

### Things to NOT Break
- Theme toggle functionality (works via `next-themes`)
- Authentication flow (Sanctum session-based)
- Admin sidebar responsive behavior (hamburger on mobile)
- Post creation/editing/deletion flows
- Form validation error display
- Mobile card-stack table view for admin

## References

- **DESIGN.md**: `docs/ux-designs/ux-simplecms-2026-07-20/DESIGN.md` — Complete component specs (buttons, inputs, badges, tables, stamps, modals), color tokens, typography system, spacing, shapes
- **EXPERIENCE.md**: `docs/ux-designs/ux-simplecms-2026-07-20/EXPERIENCE.md` — Microcopy table, component behavioral rules, state patterns, interaction primitives
- **ARCHITECTURE.md**: `docs/architecture/arch-simplecms-2026-07-20/ARCHITECTURE.md` — AD-6 (file structure), AD-7 (state management), AD-8 (dark/light mode)
- **prototype/shared.css**: `docs/prds/prd-simple-cms-2026-07-20/mockups/shared.css` — CSS variables, utility classes for stamp, seigaiha, aged-edge, badges, tables, buttons

## Dev Agent Record

### Agent Model Used

### Debug Log References

### Completion Notes List

### File List
