---
name: SimpleCMS — Retro Newspaper
status: final
sources:
  - docs/prds/prd-simple-cms-2026-07-20/prd.md
  - docs/prds/prd-simple-cms-2026-07-20/mockups/index.html
  - docs/prds/prd-simple-cms-2026-07-20/mockups/shared.css
updated: 2026-07-20
---

# SimpleCMS — Experience Spine

## Foundation

Single-surface responsive web. Next.js 15+ with Tailwind CSS. Laravel backend. The visual identity is defined in `DESIGN.md` — this spine covers behavior, information architecture, interactions, and accessibility.

Two theme modes: light (default) and dark. Theme preference is stored in browser localStorage and persists across sessions. On first visit, the system detects OS-level preference via `prefers-color-scheme` and applies the matching theme. Theme toggle is available in the header of every page.

Form factor: responsive web. Primary surface is desktop/laptop, but the interface is fully functional on tablet and mobile. No native mobile app.

## Information Architecture

| Surface | Route | Reached from | Purpose |
|---|---|---|---|
| Landing Page | `/` | Direct navigation, logo click | Public paginated list of published posts |
| Post Detail | `/posts/{slug}` | Click post title/image on landing | Full post content with featured image |
| Login | `/login` | "Login" button in header, register link | Authenticate user, redirect to admin |
| Register | `/register` | "Register" link on login page | Create new user account (viewer role) |
| Admin Posts | `/admin/posts` | Successful login, sidebar nav | Dashboard: list all posts with actions |
| Admin Create Post | `/admin/posts/create` | "New Post" button on admin posts | Form to create new post (draft by default) |
| Admin Edit Post | `/admin/posts/{id}/edit` | "Edit" button on admin posts | Form to edit existing post |
| Admin Users | `/admin/users` | Sidebar nav (admin only) | Manage user accounts and roles |

**Navigation structure:**
- Public pages: Top masthead with logo, theme toggle, login button. No sidebar.
- Admin pages: Top header with logo, theme toggle, logout button. Left sidebar (192px fixed on `lg+`) with navigation links (Posts, Users, View Site).
- Sidebar collapses to hamburger menu on mobile (`<768px`).

**Access control:**
- Public surfaces (landing, post detail, login, register): No authentication required.
- Admin surfaces: Authentication required. Redirect to `/login` if unauthenticated.
- Admin-only actions (create, edit, delete, publish, user management): Admin role required. Viewer role gets HTTP 403.

→ Composition reference: `mockups/index.html`, `mockups/post-detail.html`, `mockups/admin-posts.html`. Spine wins on conflict.

## Voice and Tone

Microcopy. Brand voice and aesthetic posture live in `DESIGN.md`.

SimpleCMS uses **newspaper terminology** to reinforce the editorial metaphor. The tone is **authoritative but approachable** — like a seasoned editor who respects the reader's intelligence.

| Do | Don't |
|---|---|
| "Latest Dispatches" | "Recent Posts" |
| "Press Room" (login page header) | "Admin Login" |
| "New Account" (register page header) | "Sign Up" |
| "Editor Dashboard" (admin subtitle) | "Admin Panel" |
| "View Site" (sidebar link) | "Frontend" |
| "Save as Draft" / "Save & Publish" | "Submit" |
| "Change Role" (user management action) | "Update Permissions" |
| "The Daily Dispatch" (masthead subtitle) | "Blog" |
| "Vol. 26 ・ No. 201" (edition bar) | "Page 1 of 12" |
| Use em dashes (—) and diamond separators (◆) | Use generic bullets or pipes |

**Empty states:**
- No posts published: "No dispatches yet. Create your first post to begin publishing."
- No drafts: "No drafts in progress."
- No users (impossible in practice, but): "No registered users."

**Error messages:**
- Validation errors: "Title is required." / "Email is already registered." / "Password must be at least 8 characters."
- Auth errors: "Invalid email or password." (never reveal which field is wrong)
- Permission errors: "You don't have permission to perform this action." (HTTP 403)

## Component Patterns

Behavioral. Visual specs live in `DESIGN.md.Components`.

| Component | Use | Behavioral rules |
|---|---|---|
| Post card | Landing page | Click anywhere on card (image or text) navigates to post detail. Image has `hover:scale-105` with 0.5s duration. Title changes to vermillion on hover. |
| Theme toggle | Global header | Click toggles between light/dark mode. Icon swaps (moon ↔ sun). Preference saved to localStorage immediately. No page reload. |
| Admin sidebar | Admin pages | Active item has paper-dark background and vermillion text. Inactive items are ink-light. Hover transitions to paper-dark. On mobile, sidebar becomes a hamburger menu. |
| Post table | Admin posts | Rows have hover state (paper-dark background). Action buttons (Edit, Publish/Unpublish, Delete) are inline. Delete triggers a confirmation dialog. |
| Rich text toolbar | Create/edit post | Toolbar buttons (Bold, Italic, H1, H2, List, Link) are non-functional in the prototype. In production, they control the WYSIWYG editor. |
| Image upload | Create/edit post | Click the dashed border area to open file picker. After selection, the area updates to show the filename with a "Remove" option. In edit mode, the current image is displayed with a "Replace image" option below. |
| Role dropdown | Admin users | Dropdown allows changing user role between Admin and Viewer. Changing role takes effect immediately. Admin cannot demote themselves (at least one admin must exist). |
| Pagination | Landing page, admin posts | "Previous" and "Next" buttons with page numbers. Current page is highlighted with ink background and paper text. Disabled state (opacity 0.4) when at first/last page. |
| Stamp | Landing page hero, footer | Decorative component with -3deg rotation. Used for "Lead Story" badge on landing page and circular hanko seal in footer. Not interactive. |
| Confirmation dialog | Delete post | Triggered by "Delete" button on admin posts list or edit page. Centered modal with semi-transparent ink backdrop (50% opacity). Shows vermillion "WARNING" stamp, "Delete Post" title, post title in vermillion, and warning message. Two buttons: "Cancel" (secondary) closes modal, "Delete" (vermillion) removes post and redirects to admin posts. Closes via: Cancel button, backdrop click, or Escape key. Focus trapped within modal while open. |

## State Patterns

| State | Surface | Treatment |
|---|---|---|
| Cold app load | All pages | No loading skeleton in v1. Pages render immediately with static content. In production, use Next.js loading states. |
| Empty post list | Admin posts | "No dispatches yet. Create your first post to begin publishing." Below: "New Post" button. |
| Draft post | Admin posts table | Badge shows "Draft" in paper-dark with ink-light text. "Publish" button appears in actions column. |
| Published post | Admin posts table | Badge shows "Published" in vermillion with white text. "Unpublish" button appears in actions column. |
| Unauthenticated access | Admin pages | Redirect to `/login`. After successful login, redirect to `/admin/posts`. |
| Viewer role access | Admin pages | Can view post list (read-only). Create, edit, delete, publish/unpublish buttons are hidden or return HTTP 403. User management link is hidden from sidebar. |
| Form validation error | Create/edit post, login, register | Error message appears below the invalid field in vermillion text. Field border turns vermillion. Form does not submit. |
| Successful form submission | Create/edit post | Redirect to admin posts list. No success toast in v1 (redirect is the confirmation). |
| Delete confirmation | Admin posts, edit post | Modal overlay appears with semi-transparent backdrop (ink at 50% opacity). Centered paper container shows: vermillion "WARNING" stamp, "Delete Post" heading (display-sm), post title in vermillion, warning message. Two action buttons: "Cancel" (btn-secondary) and "Delete" (btn-vermillion). Modal closes via: Cancel button, backdrop click, or Escape key. On confirm delete, modal closes and redirects to admin posts list. |
| Image upload in progress | Create/edit post | Not shown in v1 prototype. In production, show a loading spinner or progress bar. |
| Theme toggle | Global | Instant transition. No loading state. localStorage update is synchronous. |

## Interaction Primitives

**Mouse:** Click to navigate, click to act. Hover reveals secondary actions (post card image zoom, title color change, table row highlight). No drag-and-drop in v1.

**Touch:** All interactive elements have minimum 44×44px touch targets. No hover-only affordances on mobile — all actions are accessible via tap.

**Keyboard:**
- `Tab` — Navigate through interactive elements in reading order.
- `Enter` — Submit forms, activate buttons and links.
- `Esc` — Close confirmation dialogs, exit edit mode (future).
- Focus rings use vermillion border (visible at WCAG AA contrast).

**Banned everywhere:**
- Infinite scroll (pagination only).
- Drag-to-reorder posts (chronological order is fixed).
- Hover-only actions on mobile viewports.
- Modal stacks > 1 level deep.
- Auto-save in v1 (explicit "Save" button required).

## Accessibility Floor

Behavioral. Visual contrast lives in `DESIGN.md`.

- **WCAG 2.1 AA** across all surfaces (public and admin). Both light and dark themes verified for contrast ratios (minimum 4.5:1 for normal text, 3:1 for large text).
- **Screen reader:** All images have `alt` attributes. Form inputs have associated `<label>` elements. Navigation landmarks (`<header>`, `<main>`, `<nav>`, `<footer>`) are used correctly.
- **Keyboard navigation:** All interactive elements are focusable. `Tab` order matches visual reading order. Focus rings are visible (vermillion border on inputs, outline on buttons).
- **Theme toggle:** Accessible via keyboard. Icon has `aria-label="Toggle theme"`. No reliance on color alone to convey theme state.
- **Responsive:** Text remains readable at all viewports (minimum 16px body text). Touch targets are 44×44px minimum on mobile. No horizontal scrolling at any breakpoint.
- **Forms:** Required fields are marked with vermillion asterisk (*). Error messages are associated with their fields via `aria-describedby`. Password fields have `autocomplete` attributes.
- **Modals:** Delete confirmation modal uses `role="dialog"` and `aria-modal="true"`. Focus is trapped within the modal while open (Tab cycles through modal elements only). Focus returns to the triggering button when modal closes. Backdrop click and Escape key both dismiss the modal. Modal container has `aria-labelledby` pointing to the title element.

## Responsive & Platform

| Breakpoint | Behavior |
|---|---|
| `≥ lg` (1024px+) | Full multi-column layouts. Admin sidebar visible (192px fixed). Landing page uses 3-column post grid. |
| `md` (768px–1023px) | Landing page uses 2-column post grid. Admin sidebar collapses to icons or becomes a sheet. Tables remain tabular but with reduced padding. |
| `< md` (`sm`) (320px–767px) | Single column everywhere. Post grid becomes 1 column. Admin sidebar becomes a hamburger menu. Tables transform into card stacks with labeled fields. Masthead subtitle ("The Daily Dispatch") is hidden. |

SimpleCMS is responsive web, not a native mobile app. The public surfaces (landing, post detail) are optimized for reading on any device. The admin interface is functional on mobile for quick edits, but the primary workflow is desktop/laptop.

## Inspiration & Anti-patterns

- **Lifted from traditional Japanese newspapers:** Multi-column editorial grid, vermillion accent stamps, dense information architecture, strong rule lines, seigaiha wave patterns.
- **Lifted from Medium / Ghost:** Clean reading experience for post detail, drop cap on first paragraph, generous line height for body text.
- **Lifted from shadcn/ui:** Component vocabulary (buttons, inputs, badges, tables) — but with brand-layer overrides for the newspaper aesthetic.
- **Rejected — Infinite scroll:** Pagination is more editorial and gives the user a sense of place ("Page 1 of 12").
- **Rejected — Sidebar navigation on public pages:** The landing page is a reading experience, not an app. No sidebar — just content.
- **Rejected — Dark mode as pure inversion:** Dark mode preserves warm undertones. It's a reinterpretation, not a negative.
- **Rejected — Rounded corners (8px+):** The aesthetic is editorial precision, not consumer-app friendliness. Corners stay sharp (2px–4px).
- **Rejected — Celebratory animations:** Publishing a post is a quiet act. No confetti, no "🎉 Published!" toast. The redirect to the post list is the confirmation.

## Key Flows

### Flow 1 — First-time visitor reads a post (Alex, freelancer, 10:30pm Saturday)

1. Alex lands on the SimpleCMS homepage after clicking a link from Twitter.
2. The landing page loads in light mode (OS default). The masthead reads "SimpleCMS — The Daily Dispatch." The lead story is displayed large with a full-width mountain image.
3. Alex scrolls down. The 3-column post grid reveals 6 more posts, each with a thumbnail, category label, title, and excerpt.
4. **Climax:** Alex clicks on "The Art of Building Simple Things That Last a Lifetime." The post detail page loads. The title appears in large Playfair Display serif. The first paragraph has a drop cap in vermillion. The content is easy to read — generous line height, warm cream background, no distractions. Alex reads the entire article without interruption.
5. Alex closes the tab. The experience felt like reading a beautifully designed magazine, not a generic blog.

Failure: Post doesn't exist (draft or deleted) → 404 page with "This dispatch has not been published." Link back to landing page.

### Flow 2 — Admin publishes a new post (Jordan, content manager, 2:15pm Tuesday)

1. Jordan logs in at `/login` with email and password. Successful login redirects to `/admin/posts`.
2. The admin dashboard loads. The sidebar shows "Posts" (active) and "Users." The main area displays a table of 24 posts — 18 published, 6 drafts. Stats cards at the top show the counts.
3. Jordan clicks "New Post" (vermillion button). The create post form loads.
4. Jordan fills in the title: "Why Less Code Means Fewer Bugs." The body field receives a long-form article. Jordan clicks the dashed border area to upload a featured image — a code screenshot.
5. **Climax:** Jordan clicks "Save & Publish" (vermillion button). The form submits. The page redirects to `/admin/posts`. The new post appears at the top of the table with a "Published" badge in vermillion. Jordan doesn't need to navigate anywhere — the surface that greeted him now reflects the work he just did. He closes the laptop and heads to a meeting.

Failure: Validation error (title missing) → Error message appears below the title field in vermillion text. Form does not submit. Jordan fills in the title and tries again.

### Flow 3 — Admin promotes a viewer to admin (Morgan, site owner, 9:00am Monday)

1. Morgan logs in and navigates to `/admin/users` via the sidebar.
2. The user management page loads. Stats cards show 8 total users: 2 admins, 6 viewers. The table lists all users with email, role dropdown, join date, and "Change Role" button.
3. Morgan finds "writer1@example.com" in the table. The role dropdown currently shows "Viewer."
4. **Climax:** Morgan clicks the dropdown and selects "Admin." The role changes immediately. The badge updates to "Admin" in ink with paper text. Morgan doesn't need to click "Save" — the change is instant. The writer can now create and publish posts. Morgan moves on to the next task.

Failure: Morgan tries to demote themselves → System prevents the action. "At least one admin must exist." The dropdown reverts to "Admin."

### Flow 4 — Admin deletes a post (Casey, editor, 4:45pm Thursday)

1. Casey logs in and navigates to `/admin/posts`. The dashboard shows 24 posts in the table.
2. Casey scans the list and spots an outdated draft: "The Database You Already Have Sitting There" (status: Draft, dated Jul 8).
3. **Climax:** Casey clicks the "Delete" button in the actions column. A centered modal appears with a semi-transparent backdrop. The modal shows a vermillion "WARNING" stamp, the heading "Delete Post," the post title in vermillion, and the message "This action cannot be undone. The post and its featured image will be permanently removed." Two buttons: "Cancel" and "Delete" (vermillion).
4. Casey hesitates, then clicks "Cancel." The modal closes instantly. The post remains in the table.
5. Casey reconsiders, clicks "Delete" again. This time, Casey clicks "Delete" in the modal. The modal closes, and the page refreshes. The post is gone from the list. The stats cards update: 23 total posts, 5 drafts.

Failure: Casey accidentally clicks "Delete" instead of "Cancel" → The post is deleted. No undo mechanism in v1. Casey must recreate the post manually if it was important. This is acceptable for v1 given the small scale and the explicit confirmation step.
