---
title: Simple CMS
created: 2026-07-20
updated: 2026-07-20
status: draft
---

# PRD: Simple CMS

## 0. Document Purpose

This PRD defines the requirements for a minimal, public-facing Content Management System (CMS) built with Laravel, Next.js, MySQL, shadcn/ui, and Tailwind CSS. It is structured for a small team or solo developer using agentic coding workflows.

The document focuses on three core capabilities: a public landing page, post creation/management, and user accounts with role-based access control. Scope boundaries are explicit to prevent feature creep during development.

## 1. Vision

A lightweight, fast CMS that allows administrators to publish content (posts) and visitors to read them. The system prioritizes simplicity and speed-to-launch over feature richness. Content authors manage posts through a clean, minimal interface. Visitors browse published content through a responsive landing page.

The CMS solves the problem of "I need to publish content online without building a full blog platform or using WordPress." It is opinionated in its minimalism: no comments, no categories, no tags, no complex workflows — just posts and publishing. The interface supports both dark and light themes, allowing users to choose their preferred reading experience based on ambient lighting or personal preference.

## 2. Target User

### 2.1 Jobs To Be Done

**Content Administrator:**
- Publish content quickly without learning a complex system
- Manage existing posts (edit, delete, unpublish)
- Control who can access the admin interface

**Public Visitor:**
- Read published content on any device
- Find recent posts easily
- Have a fast, responsive reading experience

### 2.2 Non-Users (v1)

- Multi-author teams with complex editorial workflows
- Users needing content scheduling or versioning
- Visitors expecting interactive features (comments, social sharing)
- Content requiring categorization, tagging, or search

## 3. Glossary

- **Post** — A content item with a title, body (rich text), optional featured image, and publication status (draft/published). Posts have a creation timestamp and optional update timestamp.
- **User** — An authenticated account with a role (admin or viewer). Users can log in and access the admin interface based on their role.
- **Admin** — A user role with permissions to create, edit, delete, and publish posts. Can also manage other users.
- **Viewer** — A user role with read-only access to the admin interface. Can view posts but cannot modify them.
- **Landing Page** — The public-facing homepage displaying a list of published posts in reverse chronological order.
- **Admin Dashboard** — The authenticated interface for managing posts and users.
- **Dark Mode** — A color theme with light text on a dark background, reducing eye strain in low-light environments.
- **Light Mode** — A color theme with dark text on a light background, optimized for bright environments and traditional reading.
- **Theme Toggle** — A UI control (typically a button or switch) that allows users to switch between dark and light modes. The preference is persisted across sessions.

## 4. Features

### 4.1 Public Landing Page

**Description:** A responsive, public-facing page that displays published posts to visitors without authentication. The landing page is the entry point for all public traffic. Realizes the visitor's job to read published content.

**Functional Requirements:**

#### FR-1: Display Published Posts List

The system displays a paginated list of published posts on the landing page, ordered by creation date (newest first). Each post preview shows the title, publication date, and a 150-character excerpt of the body content.

**Consequences (testable):**
- Landing page loads without authentication
- Only posts with status="published" appear in the list
- Posts are sorted by created_at DESC
- Each post preview displays title, publication date (formatted as YYYY-MM-DD), and excerpt (first 150 characters of body, truncated at word boundary)
- Pagination shows 10 posts per page with "Previous" and "Next" navigation
- Page returns HTTP 200 with HTML content type

#### FR-2: Display Individual Post

The system displays the full content of a single published post when a visitor clicks on a post preview. The post page shows the title, publication date, featured image (if present), and full body content.

**Consequences (testable):**
- Clicking a post preview navigates to `/posts/{slug}` or `/posts/{id}`
- Post detail page displays title, publication date, featured image (if exists), and full body content
- Body content renders as HTML (supports basic formatting: paragraphs, headings, lists, links)
- Post detail page returns HTTP 200 for published posts
- Post detail page returns HTTP 404 for draft posts or non-existent posts
- Featured image displays at full width (max 1200px) above the post content

#### FR-3: Responsive Design (Public and Admin)

All pages — both public-facing (landing page, post detail) and admin interface (post list, create/edit forms, user management) — render correctly on mobile (320px+), tablet (768px+), and desktop (1024px+) viewports.

**Consequences (testable):**
- Layout adapts to viewport width using responsive breakpoints on every page
- Text remains readable (minimum 16px font size) on all viewports
- Images scale proportionally and do not overflow viewport
- Navigation elements remain accessible on mobile (no hover-only interactions)
- Admin post list table collapses to a card/stack layout on mobile viewports
- Admin forms (create/edit post, user management) stack vertically on mobile and remain fully usable
- Admin action buttons (edit, delete, publish/unpublish) remain tappable on mobile (minimum 44×44px touch targets)
- Sidebar or top navigation collapses to a hamburger menu on mobile in the admin interface

#### FR-14: Theme Toggle (Dark/Light Mode)

Every page in the application — both public-facing and admin — includes a theme toggle control that allows users to switch between dark mode and light mode. The user's theme preference is persisted in browser storage and restored on subsequent visits. If no preference is stored, the system respects the operating system's preferred color scheme.

**Consequences (testable):**
- A theme toggle button is visible in the header of every page (public landing, post detail, login, register, all admin pages)
- Clicking the toggle switches between dark mode (light text on dark background) and light mode (dark text on light background)
- All UI elements (text, backgrounds, borders, buttons, form inputs, badges) adapt their colors appropriately in both themes
- Theme preference is stored in localStorage (or equivalent browser storage) and persists across page reloads and new sessions
- On first visit (no stored preference), the system detects the OS-level color scheme preference via `prefers-color-scheme` media query and applies the matching theme
- Theme transition is instantaneous (no page reload required)
- Both themes meet WCAG 2.1 AA contrast requirements (minimum 4.5:1 for normal text, 3:1 for large text)
- The toggle button displays an icon indicating the current mode (e.g., moon icon in light mode, sun icon in dark mode)

### 4.2 Post Management

**Description:** An authenticated interface for creating, editing, and managing posts. Only users with the "admin" role can perform write operations. This feature realizes the content administrator's job to publish and manage content.

**Functional Requirements:**

#### FR-4: Create New Post

An admin user can create a new post by providing a title (required), body content (required), and optionally uploading a featured image. The post is saved as a draft by default.

**Consequences (testable):**
- Admin user can access "Create Post" form at `/admin/posts/create`
- Form includes fields: title (text input, required), body (rich text editor, required), featured image (file upload, optional)
- Submitting the form creates a post with status="draft" and redirects to the post list
- Title is stored as a string (max 255 characters)
- Body is stored as HTML (sanitized to prevent XSS)
- Featured image is stored in `/storage/posts/` with a unique filename
- System returns validation errors if title or body is missing
- Non-admin users cannot access the create form (HTTP 403)

#### FR-5: Edit Existing Post

An admin user can edit an existing post's title, body, and featured image. Changes are saved immediately.

**Consequences (testable):**
- Admin user can access "Edit Post" form at `/admin/posts/{id}/edit`
- Form pre-populates with existing post data
- Submitting the form updates the post and redirects to the post list
- Editing a published post keeps it published (status unchanged)
- Editing a draft post keeps it as draft (status unchanged)
- System updates the `updated_at` timestamp on save
- Non-admin users cannot access the edit form (HTTP 403)

#### FR-6: Delete Post

An admin user can delete a post. Deletion is permanent and removes the post and its associated featured image from the system.

**Consequences (testable):**
- Admin user can click "Delete" button on post list or edit page
- System displays a confirmation dialog before deletion
- Confirming deletion removes the post record from the database
- Confirming deletion removes the associated featured image file from storage
- System redirects to the post list after deletion
- Non-admin users cannot delete posts (HTTP 403)

#### FR-7: Publish/Unpublish Post

An admin user can change a post's status between "draft" and "published". Published posts appear on the landing page; draft posts do not.

**Consequences (testable):**
- Admin user can click "Publish" button on a draft post to change status to "published"
- Admin user can click "Unpublish" button on a published post to change status to "draft"
- Status change takes effect immediately
- Published posts appear on the landing page within 1 second of status change
- Draft posts do not appear on the landing page
- Non-admin users cannot change post status (HTTP 403)

#### FR-8: List Posts in Admin Dashboard

An admin user can view a list of all posts (both draft and published) in the admin dashboard. The list shows the post title, status, creation date, and action buttons (edit, delete, publish/unpublish).

**Consequences (testable):**
- Admin user can access post list at `/admin/posts`
- List displays all posts (draft and published) ordered by created_at DESC
- Each row shows: title, status badge (draft/published), creation date, and action buttons
- Action buttons: "Edit" (navigates to edit page), "Delete" (triggers deletion flow), "Publish" or "Unpublish" (toggles status)
- List is paginated (20 posts per page)
- Non-admin users cannot access the admin post list (HTTP 403)

### 4.3 User Authentication and RBAC

**Description:** A user account system with role-based access control. Users can register, log in, and access the admin interface based on their assigned role. This feature realizes the administrator's job to control access to the CMS.

**Functional Requirements:**

#### FR-9: User Registration

A visitor can create a new user account by providing an email address and password. New accounts are assigned the "viewer" role by default.

**Consequences (testable):**
- Registration form accessible at `/register`
- Form fields: email (required, valid email format, unique), password (required, min 8 characters), password confirmation (required, matches password)
- Successful registration creates a user with role="viewer" and redirects to login page
- System returns validation errors for invalid or duplicate email
- System returns validation errors for weak or mismatched password
- Registered user receives a success message prompting them to log in

#### FR-10: User Login

A registered user can log in with their email and password. Successful login grants access to the admin dashboard based on their role.

**Consequences (testable):**
- Login form accessible at `/login`
- Form fields: email (required), password (required)
- Successful login creates a session and redirects to `/admin/posts`
- Invalid credentials return an error message ("Invalid email or password")
- Authenticated users accessing `/login` are redirected to `/admin/posts`
- Session expires after 24 hours of inactivity

#### FR-11: User Logout

An authenticated user can log out, ending their session.

**Consequences (testable):**
- "Logout" button visible in admin dashboard header
- Clicking "Logout" destroys the session and redirects to `/login`
- Logged-out users cannot access `/admin/*` routes (redirect to `/login`)

#### FR-12: Role-Based Access Control (Admin)

Users with the "admin" role can create, edit, delete, and publish posts. Users with the "viewer" role can only view the admin dashboard (read-only access).

**Consequences (testable):**
- Admin users can access all post management features (FR-4 through FR-8)
- Viewer users can access `/admin/posts` (read-only list view)
- Viewer users cannot access create, edit, or delete actions (HTTP 403)
- Viewer users cannot publish/unpublish posts (HTTP 403)
- System enforces role checks on all admin routes

#### FR-13: User Management (Admin Only)

An admin user can view a list of all users and change their roles. Only admin users can access the user management interface.

**Consequences (testable):**
- Admin users can access user list at `/admin/users`
- List displays all users with email, role, and creation date
- Admin users can change a user's role via a dropdown or button
- Role change takes effect immediately
- System prevents admin users from demoting themselves (at least one admin must exist)
- Viewer users cannot access `/admin/users` (HTTP 403)

## 5. Non-Goals (Explicit)

The following are explicitly **not** included in v1 to prevent feature creep:

- **Content scheduling** — No future-dated publishing or scheduled posts
- **Post versioning** — No history or rollback; edits overwrite immediately
- **Categories or tags** — No content organization beyond chronological order
- **Search functionality** — No search for posts (visitors browse the list)
- **Comments or social features** — No user interaction on posts
- **Rich media beyond images** — No video, audio, or file attachments
- **Multi-language support** — Single language only
- **SEO customization** — No meta tags, Open Graph, or sitemap configuration
- **Analytics or tracking** — No built-in page views or user tracking
- **Email notifications** — No email alerts for new posts or user actions
- **API access** — No public API for headless consumption
- **Content import/export** — No bulk operations or migration tools
- **Advanced user profiles** — No user avatars, bios, or public profiles
- **Password reset** — No "forgot password" flow; admins manually reset if needed [ASSUMPTION: manual password reset is acceptable for v1]

## 6. Cross-Cutting Non-Functional Requirements

**NFR-1: Mobile Responsiveness** — The entire application (public pages and admin interface) must be fully usable on mobile devices. This is not a "nice-to-have" — it is a core requirement. All interactive elements must work with touch input, layouts must adapt to narrow viewports, and no functionality may be hidden behind desktop-only interactions. This applies to every screen in the system without exception.

**NFR-2: Performance** — All pages (public and admin) must load in under 2 seconds on a standard 4G connection. Images must be optimized and served in modern formats (WebP/AVIF where supported). The admin interface must remain snappy even with 100+ posts in the database.

**NFR-3: Security** — All user input must be sanitized to prevent XSS attacks. Passwords must be hashed using bcrypt or argon2. CSRF protection must be enabled on all forms. SQL queries must use parameterized statements (Eloquent ORM handles this by default). Admin routes must enforce authentication and role checks on every request.

**NFR-4: Theme Support (Dark/Light Mode)** — The application must support both dark and light color themes across all pages. This is implemented client-side using CSS custom properties (CSS variables) and Tailwind CSS's `darkMode: 'class'` configuration. Theme preference is stored in browser localStorage and persists across sessions. The implementation must not require a page reload to switch themes. Both themes must maintain WCAG 2.1 AA accessibility standards for color contrast. The theme toggle is a global UI element present in the header of every page.

## 7. MVP Scope

### 7.1 In Scope

- Public landing page with paginated post list
- Individual post detail pages
- Post CRUD (create, read, update, delete)
- Post publish/unpublish workflow
- User registration and login
- Role-based access control (admin/viewer)
- Basic user management (role assignment)
- Mobile-responsive design for both public pages and admin dashboard (mobile/tablet/desktop)
- Featured image upload for posts
- Dark/light mode theme toggle with persistent preference (client-side storage)

### 7.2 Out of Scope for MVP

- Content scheduling (deferred to v2 — adds complexity without core value)
- Post versioning (deferred to v2 — simple overwrite is sufficient for v1)
- Categories/tags (deferred to v2 — chronological list is enough for launch)
- Search (deferred to v2 — small post count makes browsing viable)
- Comments (not planned — out of scope for simple CMS)
- API access (not planned — web interface is the only surface)
- Password reset flow (deferred to v2 — manual admin intervention acceptable for small user base)

## 8. Success Metrics

**Primary**
- **SM-1**: Time to publish a post — from clicking "Create Post" to post appearing on landing page, target < 2 minutes for a simple text post. Validates FR-4, FR-7.
- **SM-2**: Public page load time — landing page loads in < 2 seconds on 4G connection. Validates FR-1, FR-3.

**Secondary**
- **SM-3**: Admin task completion rate — 90% of admins can create and publish a post without errors on first attempt. Validates FR-4, FR-7, FR-8.

**Counter-metrics (do not optimize)**
- **SM-C1**: Number of features added beyond MVP scope — should remain at 0 during v1 development. Counterbalances the temptation to add "just one more thing."

## 9. Open Questions

1. **Image storage** — Should featured images be stored locally on the server or use a cloud storage service (e.g., S3)? [ASSUMPTION: local storage for simplicity, but this may need revisiting for production deployments]
2. **Rich text editor** — Which rich text editor should be used for post body input? [ASSUMPTION: a lightweight WYSIWYG editor like TipTap or Quill, but specific choice deferred to implementation]
3. **Initial admin user** — How is the first admin user created? [ASSUMPTION: a database seeder or artisan command creates the first admin account during deployment]
4. **Deployment environment** — Where will this be hosted? [ASSUMPTION: a standard LAMP/LEMP stack or managed hosting, but specific infrastructure deferred]
5. **Password reset** — Is manual password reset truly acceptable, or should a "forgot password" flow be included in v1? [ASSUMPTION: manual is acceptable for v1 given the small expected user count]

## 10. Assumptions Index

- **[ASSUMPTION]** Local image storage is acceptable for v1 (Open Question #1)
- **[ASSUMPTION]** A lightweight WYSIWYG editor (TipTap/Quill) is sufficient for post body input (Open Question #3)
- **[ASSUMPTION]** First admin user is created via database seeder or CLI command during deployment (Open Question #3)
- **[ASSUMPTION]** Manual password reset is acceptable for v1; no "forgot password" flow needed (Open Question #5, Non-Goals)
- **[ASSUMPTION]** Post slugs or IDs are used for URLs (e.g., `/posts/123` or `/posts/my-post-title`) — specific format deferred to implementation
- **[ASSUMPTION]** Rich text body content is sanitized on save to prevent XSS attacks
- **[ASSUMPTION]** Session-based authentication is used (not JWT or token-based) for simplicity
- **[ASSUMPTION]** The system supports a small number of concurrent users (< 100) — no advanced caching or scaling needed for v1
- **[ASSUMPTION]** All timestamps are stored in UTC and displayed in the user's local timezone (or a single timezone for v1)
- **[ASSUMPTION]** The landing page and admin interface are part of the same Next.js application (not separate apps)
- **[ASSUMPTION]** Dark/light mode theme preference is stored client-side in browser localStorage (not in user accounts or server-side) — this means theme preference is per-device, not per-user-account
- **[ASSUMPTION]** Theme toggle is implemented using Tailwind CSS's `darkMode: 'class'` configuration with CSS custom properties for color tokens
- **[ASSUMPTION]** Both dark and light themes are designed to meet WCAG 2.1 AA contrast requirements without requiring additional accessibility testing per theme
