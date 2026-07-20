---
stepsCompleted: [1, 2]
inputDocuments:
  - docs/prds/prd-simple-cms-2026-07-20/prd.md
  - docs/architecture/arch-simplecms-2026-07-20/ARCHITECTURE.md
  - docs/ux-designs/ux-simplecms-2026-07-20/DESIGN.md
  - docs/ux-designs/ux-simplecms-2026-07-20/EXPERIENCE.md
  - docs/prds/prd-simple-cms-2026-07-20/mockups/index.html
  - docs/prds/prd-simple-cms-2026-07-20/mockups/post-detail.html
  - docs/prds/prd-simple-cms-2026-07-20/mockups/login.html
  - docs/prds/prd-simple-cms-2026-07-20/mockups/register.html
  - docs/prds/prd-simple-cms-2026-07-20/mockups/admin-posts.html
  - docs/prds/prd-simple-cms-2026-07-20/mockups/admin-post-create.html
  - docs/prds/prd-simple-cms-2026-07-20/mockups/admin-post-edit.html
  - docs/prds/prd-simple-cms-2026-07-20/mockups/admin-users.html
  - docs/prds/prd-simple-cms-2026-07-20/mockups/shared.css
---

# SimpleCMS - Epic Breakdown

## Overview

This document provides the complete epic and story breakdown for SimpleCMS, decomposing the requirements from the PRD, UX Design, and Architecture into implementable stories.

**Reference Materials:**
- Interactive prototype mockups located in `docs/prds/prd-simple-cms-2026-07-20/mockups/`
- All 8 pages are interactive and linked together for navigation testing
- Prototype demonstrates the Retro Japanese Newspaper aesthetic with dark/light mode

## Requirements Inventory

### Functional Requirements

**Public Pages:**
- FR-1: Display published posts list (paginated, 10 per page, newest first)
- FR-2: Display individual post detail page
- FR-3: Responsive design (mobile/tablet/desktop)
- FR-14: Theme toggle (dark/light mode with persistence)

**Post Management:**
- FR-4: Create new post (title, body, optional image, draft by default)
- FR-5: Edit existing post
- FR-6: Delete post (with confirmation dialog)
- FR-7: Publish/unpublish post
- FR-8: List all posts in admin dashboard

**Authentication & RBAC:**
- FR-9: User registration (default role: viewer)
- FR-10: User login
- FR-11: User logout
- FR-12: Role-based access control (admin vs viewer)
- FR-13: User management (admin only)

### NonFunctional Requirements

- NFR-1: Mobile responsiveness (all pages, all devices)
- NFR-2: Performance (<2s load time on 4G)
- NFR-3: Security (XSS prevention, CSRF, bcrypt, parameterized queries)
- NFR-4: Theme support (dark/light mode with WCAG AA contrast)

### Additional Requirements

**Architecture (from ARCHITECTURE.md):**
- AD-1: Monolithic architecture (Laravel + Next.js in single repo)
- AD-2: Technology stack (Laravel 11, Next.js 15, MySQL 8, shadcn/ui, Tailwind)
- AD-3: Database schema (users + posts tables with specific structure)
- AD-4: API design (RESTful endpoints for public, auth, admin)
- AD-5: Authentication flow (session-based with Sanctum)
- AD-6: File structure (specific directory layout)
- AD-7: State management (RSC for public, client fetch for admin)
- AD-8: Dark/light mode implementation (next-themes)
- AD-9: Deployment strategy (Vercel + VPS)
- AD-10: Performance considerations (ISR, image optimization)
- AD-11: Security checklist (bcrypt, CSRF, XSS prevention, etc.)

**Starter Template:** No specific starter template mentioned. Greenfield project.

### UX Design Requirements

**Visual Identity (from DESIGN.md):**
- UX-DR1: Implement Retro Japanese Newspaper aesthetic (cream paper, ink, vermillion palette)
- UX-DR2: Typography system (Playfair Display for headlines, Noto Serif for body, Inter for UI)
- UX-DR3: Sharp corner design language (2-4px border radius)
- UX-DR4: Editorial grid layout (12-column for landing, sidebar for admin)
- UX-DR5: Color tokens for light and dark modes (CSS custom properties)

**Components (from DESIGN.md):**
- UX-DR6: Button components (3 variants: primary, vermillion, secondary)
- UX-DR7: Input components (newspaper-styled with focus states)
- UX-DR8: Badge components (published/draft variants)
- UX-DR9: Table components (newspaper-styled with mobile card view)
- UX-DR10: Card components (post cards with hover effects)
- UX-DR11: Delete confirmation modal (specific design with stamp, warning message)
- UX-DR12: Theme toggle component (moon/sun icons)
- UX-DR13: Stamp component (vermillion border, -3deg rotation)

**Interaction Patterns (from EXPERIENCE.md):**
- UX-DR14: Post card interactions (click anywhere, image zoom on hover)
- UX-DR15: Admin sidebar navigation (active state, mobile hamburger)
- UX-DR16: Image upload component (drag-drop area, preview)
- UX-DR17: Rich text toolbar (Bold, Italic, H1, H2, List, Link)
- UX-DR18: Role dropdown with immediate effect
- UX-DR19: Pagination component (previous/next with page numbers)

**Accessibility (from EXPERIENCE.md):**
- UX-DR20: WCAG 2.1 AA compliance (contrast ratios, focus management)
- UX-DR21: Keyboard navigation (Tab order, Enter to submit, Esc to close modals)
- UX-DR22: Screen reader support (alt text, labels, ARIA attributes)
- UX-DR23: Modal focus trap (delete confirmation)
- UX-DR24: Touch targets (minimum 44×44px on mobile)

**Responsive Design (from EXPERIENCE.md):**
- UX-DR25: Desktop layout (≥1024px): full multi-column, visible sidebar
- UX-DR26: Tablet layout (768-1023px): 2-column grid, collapsible sidebar
- UX-DR27: Mobile layout (<768px): single column, hamburger menu, card-stack tables

### FR Coverage Map

| Requirement | Epic | Description |
|-------------|------|-------------|
| FR-1 | Epic 1 | Display published posts list |
| FR-2 | Epic 1 | Display individual post detail |
| FR-3 | Epic 1 | Responsive design |
| FR-4 | Epic 2 | Create new post |
| FR-5 | Epic 2 | Edit existing post |
| FR-6 | Epic 2 | Delete post |
| FR-7 | Epic 2 | Publish/unpublish post |
| FR-8 | Epic 2 | List posts in admin dashboard |
| FR-9 | Epic 2 | User registration |
| FR-10 | Epic 2 | User login |
| FR-11 | Epic 2 | User logout |
| FR-12 | Epic 2 | Role-based access control |
| FR-13 | Epic 2 | User management |
| FR-14 | Epic 1 | Theme toggle (dark/light mode) |
| NFR-1 | Epic 1 | Mobile responsiveness |
| NFR-2 | Epic 1 | Performance (<2s load) |
| NFR-3 | Epic 2 | Security (XSS, CSRF, bcrypt) |
| NFR-4 | Epic 1 | Theme support (WCAG AA) |
| UX-DR1-13 | Epic 1 | Design system & components |
| UX-DR14-19 | Epic 1 & 2 | Interaction patterns |
| UX-DR20-24 | Epic 1 | Accessibility |
| UX-DR25-27 | Epic 1 | Responsive layouts |

## Epic List

### Epic 1: Public Content Discovery
Visitors can browse published posts and read content on any device with their preferred theme.

**What this delivers:**
- Complete project setup (Laravel backend + Next.js frontend)
- Design system implementation (retro newspaper aesthetic, dark/light mode)
- Reusable UI components (buttons, inputs, badges, cards, modals)
- Public landing page with paginated post list
- Individual post detail pages
- Responsive design (mobile/tablet/desktop)
- Theme toggle with persistence

**FRs covered:** FR-1, FR-2, FR-3, FR-14  
**UX-DRs covered:** UX-DR1 through UX-DR27 (entire design system)  
**NFRs covered:** NFR-1 (responsive), NFR-2 (performance), NFR-4 (theme)

**Why this is standalone:** Visitors can access the site and read content without any authentication. This is the core value proposition of the CMS.

### Epic 2: Admin Content & User Management
Admins can create, edit, delete, and publish posts through an intuitive interface. Users can register, log in, and access role-based features. Admins can manage user roles.

**What this delivers:**
- User registration (default role: viewer)
- User login/logout with session management
- Role-based access control (admin vs viewer)
- Admin dashboard with post list
- Create post form (title, body, image upload)
- Edit post form (pre-populated with existing data)
- Delete post with confirmation modal
- Publish/unpublish workflow
- User management interface (admin only)
- Security hardening (password hashing, CSRF, XSS prevention)

**FRs covered:** FR-4, FR-5, FR-6, FR-7, FR-8, FR-9, FR-10, FR-11, FR-12, FR-13  
**UX-DRs covered:** UX-DR14 through UX-DR19 (admin interactions)  
**NFRs covered:** NFR-3 (security)

**Why this is standalone:** This epic delivers the complete admin experience. Users can register and log in, and admins can manage content and users. It builds on Epic 1 (uses the design system) but is fully functional on its own.

**Why merge auth + content management:** Both target admin pages, share the same sidebar layout, and require authentication middleware. Merging reduces file churn and delivers the complete admin experience in one cohesive epic.
