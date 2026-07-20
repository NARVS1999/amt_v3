---
title: SimpleCMS Architecture
created: 2026-07-20
updated: 2026-07-20
status: draft
stack:
  backend: Laravel 11
  frontend: Next.js 15
  database: MySQL 8
  ui: shadcn/ui + Tailwind CSS
  auth: Laravel Sanctum (session-based)
---

# SimpleCMS Architecture Spine

## AD-1: Monolithic Architecture [ADOPTED]

**Decision:** Single Laravel application serving both API and server-rendered pages via Next.js frontend.

**Binds:** 
- All code in one repository
- Laravel handles auth, API, file storage
- Next.js handles all UI rendering (SSR + CSR)
- Shared MySQL database

**Prevents:**
- Microservices complexity
- Cross-service communication overhead
- Separate deployment pipelines

**Rationale:** Simple CMS with <100 concurrent users doesn't need distributed architecture. Monolith is faster to build, deploy, and debug. [ASSUMPTION: team is 1-3 developers]

---

## AD-2: Technology Stack [ADOPTED]

**Backend:**
- Laravel 11 (PHP 8.2+)
- Laravel Sanctum for session-based authentication
- Laravel Filesystem for image storage (local disk)
- MySQL 8 for database

**Frontend:**
- Next.js 15 (App Router)
- React 18
- shadcn/ui component library
- Tailwind CSS for styling
- next-themes for dark/light mode

**Why this stack:**
- Laravel: rapid development, built-in auth, file handling, validation
- Next.js: SSR for SEO on public pages, CSR for admin interactivity
- shadcn/ui: accessible, customizable, works with Tailwind
- MySQL: proven, widely supported, fits the use case

---

## AD-3: Database Schema [ADOPTED]

```sql
-- Users table
users
  id (PK, bigint, auto-increment)
  email (varchar 255, unique)
  password (varchar 255, bcrypt hashed)
  role (enum: 'admin', 'viewer', default 'viewer')
  created_at (timestamp)
  updated_at (timestamp)

-- Posts table
posts
  id (PK, bigint, auto-increment)
  title (varchar 255)
  slug (varchar 255, unique, generated from title)
  body (longtext, sanitized HTML)
  featured_image (varchar 255, nullable, file path)
  status (enum: 'draft', 'published', default 'draft')
  created_at (timestamp)
  updated_at (timestamp)
  
-- Indexes
CREATE INDEX idx_posts_status ON posts(status);
CREATE INDEX idx_posts_created_at ON posts(created_at DESC);
```

**Design decisions:**
- No categories/tags (explicitly out of scope)
- No versioning (edits overwrite)
- Slug generated server-side from title (URL-friendly)
- Featured image stored as relative path, not full URL
- Timestamps in UTC, displayed in user's timezone on frontend

---

## AD-4: API Design [ADOPTED]

**Public endpoints (no auth):**
```
GET  /api/posts              → paginated list (10 per page)
GET  /api/posts/{slug}       → single post detail
```

**Auth endpoints:**
```
POST /api/register           → create account (role: viewer)
POST /api/login              → authenticate, return session
POST /api/logout             → destroy session
```

**Admin endpoints (auth required, admin role):**
```
GET    /api/admin/posts              → all posts (draft + published)
POST   /api/admin/posts              → create post
GET    /api/admin/posts/{id}         → get post for editing
PUT    /api/admin/posts/{id}         → update post
DELETE /api/admin/posts/{id}         → delete post
PATCH  /api/admin/posts/{id}/publish → toggle status

GET    /api/admin/users              → list all users
PATCH  /api/admin/users/{id}/role    → change user role
```

**Response format:**
```json
{
  "data": { ... },
  "meta": { "current_page": 1, "last_page": 5, "per_page": 10 }
}
```

**Error format:**
```json
{
  "message": "Validation failed",
  "errors": { "title": ["The title field is required."] }
}
```

---

## AD-5: Authentication Flow [ADOPTED]

**Flow:**
1. User registers → Laravel creates account with `role: viewer`
2. User logs in → Laravel creates session, returns session cookie
3. Next.js stores session in httpOnly cookie (Sanctum handles this)
4. Every API request includes session cookie automatically
5. Laravel middleware checks:
   - `/api/admin/*` routes require authentication
   - Write operations require `role: admin`
6. Logout → Laravel destroys session, clears cookie

**Security:**
- Passwords hashed with bcrypt (cost 10)
- CSRF protection on all forms (Laravel built-in)
- Session expires after 24 hours of inactivity
- SQL injection prevented by Eloquent ORM (parameterized queries)
- XSS prevented by sanitizing HTML on save (HTMLPurifier) [ASSUMPTION]

---

## AD-6: File Structure [ADOPTED]

```
simplecms/
├── backend/                    # Laravel application
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   │   ├── PostController.php
│   │   │   │   ├── AuthController.php
│   │   │   │   └── UserController.php
│   │   │   ├── Middleware/
│   │   │   │   └── EnsureUserIsAdmin.php
│   │   │   └── Requests/
│   │   │       ├── StorePostRequest.php
│   │   │       └── UpdatePostRequest.php
│   │   └── Models/
│   │       ├── User.php
│   │       └── Post.php
│   ├── database/
│   │   ├── migrations/
│   │   │   ├── create_users_table.php
│   │   │   └── create_posts_table.php
│   │   └── seeders/
│   │       └── AdminUserSeeder.php
│   ├── routes/
│   │   ├── api.php
│   │   └── web.php
│   └── storage/
│       └── app/
│           └── public/
│               └── posts/      # uploaded images
│
├── frontend/                   # Next.js application
│   ├── app/
│   │   ├── (public)/           # public routes (no layout)
│   │   │   ├── page.tsx        # landing page
│   │   │   └── posts/
│   │   │       └── [slug]/
│   │   │           └── page.tsx
│   │   ├── (auth)/             # auth routes
│   │   │   ├── login/
│   │   │   │   └── page.tsx
│   │   │   └── register/
│   │   │       └── page.tsx
│   │   ├── admin/              # admin routes (protected)
│   │   │   ├── layout.tsx      # sidebar layout
│   │   │   ├── posts/
│   │   │   │   ├── page.tsx    # post list
│   │   │   │   ├── create/
│   │   │   │   │   └── page.tsx
│   │   │   │   └── [id]/
│   │   │   │       └── edit/
│   │   │   │           └── page.tsx
│   │   │   └── users/
│   │   │       └── page.tsx
│   │   ├── layout.tsx          # root layout (theme provider)
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                 # shadcn components
│   │   ├── post-card.tsx
│   │   ├── post-form.tsx
│   │   ├── delete-modal.tsx
│   │   └── theme-toggle.tsx
│   ├── lib/
│   │   ├── api.ts              # API client
│   │   └── utils.ts
│   └── public/
│       └── images/
│
└── docs/
    ├── prds/
    ├── ux-designs/
    └── architecture/
```

---

## AD-7: State Management [ADOPTED]

**Server state (posts, users):**
- Fetched via React Server Components (RSC) on public pages
- Fetched via client-side `fetch` on admin pages
- Cached with Next.js `revalidate` (60 seconds for public pages)

**Client state:**
- Theme preference: `localStorage` (via next-themes)
- Form state: React `useState` (no global store needed)
- Modal state: local component state

**Why no Redux/Zustand:**
- Simple CMS with minimal client state
- Server state is authoritative (no optimistic updates needed)
- React Query would be overkill for this scale

---

## AD-8: Dark/Light Mode Implementation [ADOPTED]

**Approach:**
- Use `next-themes` library
- Store preference in `localStorage`
- Apply `dark` class to `<html>` element
- Tailwind's `darkMode: 'class'` configuration

**Implementation:**
```tsx
// app/layout.tsx
import { ThemeProvider } from 'next-themes';

export default function RootLayout({ children }) {
  return (
    <html suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system">
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

**CSS variables:**
- Define in `globals.css` using CSS custom properties
- Light mode: `:root { --paper: #F5F0E8; ... }`
- Dark mode: `.dark { --paper: #1A1816; ... }`
- Components reference variables, not hardcoded colors

---

## AD-9: Deployment Strategy [ASSUMPTION]

**Recommended setup:**
- **Backend:** Laravel on shared hosting (cPanel) or VPS (DigitalOcean, Linode)
- **Frontend:** Vercel (optimal for Next.js) or same VPS as backend
- **Database:** MySQL on same server (small scale)
- **File storage:** Local disk (backend server)

**Environment variables:**
```env
# Backend (.env)
APP_URL=https://api.simplecms.com
DATABASE_URL=mysql://user:pass@localhost:3306/simplecms
FILESYSTEM_DISK=local

# Frontend (.env.local)
NEXT_PUBLIC_API_URL=https://api.simplecms.com
```

**Build process:**
```bash
# Backend
composer install --optimize-autoloader
php artisan config:cache
php artisan route:cache
php artisan migrate --force

# Frontend
npm ci
npm run build
```

---

## AD-10: Performance Considerations [ADOPTED]

**Public pages (SSR):**
- Next.js ISR (Incremental Static Regeneration) with 60s revalidation
- Images optimized via Next.js `<Image>` component (WebP/AVIF)
- Lazy load below-fold images

**Admin pages (CSR):**
- Paginate post list (20 per page)
- Debounce search/filter inputs
- Cache API responses in browser (5 minutes)

**Database:**
- Index on `posts.status` and `posts.created_at`
- Eager load relationships (none in v1, but prepare for future)
- Use `select()` to limit columns on list queries

---

## AD-11: Security Checklist [ADOPTED]

- [ ] Password hashing: bcrypt (Laravel default)
- [ ] CSRF protection: enabled on all forms
- [ ] SQL injection: prevented by Eloquent ORM
- [ ] XSS: sanitize HTML on save (HTMLPurifier)
- [ ] File upload: validate MIME type, limit size (5MB), store outside webroot
- [ ] Rate limiting: 60 requests/minute on auth endpoints
- [ ] Session security: httpOnly, secure, sameSite cookies
- [ ] Role-based access: middleware on all admin routes
- [ ] Input validation: Laravel Form Requests on all endpoints

---

## Deferred (Not Deciding Now)

**D-1: Caching layer** — Redis/Memcached not needed for <100 users. Revisit if performance issues arise.

**D-2: Queue system** — No background jobs in v1 (no email, no image processing). Add Laravel Queue if v2 adds email notifications.

**D-3: API versioning** — Not needed for v1 (single frontend consumer). Add `/api/v1/` prefix if public API is added later.

**D-4: Image CDN** — Local storage is fine for v1. Add Cloudinary/Imgix if image delivery becomes a bottleneck.

**D-5: Search functionality** — MySQL `LIKE` queries work for <1000 posts. Add Laravel Scout + Algolia if full-text search is needed.

**D-6: Multi-language support** — Single language in v1. Add Laravel Localization if internationalization is required.

---

## Open Questions

**Q-1: HTML sanitization library** — HTMLPurifier is the default choice, but it's heavy. Should we use a lighter alternative like `strip_tags()` with allowed tags? [ASSUMPTION: HTMLPurifier for security]

**Q-2: Image processing** — Should we resize uploaded images (e.g., max 1200px width) or store originals? [ASSUMPTION: store originals, let frontend handle responsive sizes]

**Q-3: Slug generation** — Auto-generate from title (e.g., "My Post" → "my-post") or let user edit? [ASSUMPTION: auto-generate, make editable in form]

**Q-4: Pagination strategy** — Cursor-based (better for infinite scroll) or offset-based (simpler, fine for this scale)? [ASSUMPTION: offset-based for simplicity]

---

## Architecture Diagram

```mermaid
graph TB
    subgraph "Frontend (Next.js)"
        A[Public Pages<br/>SSR + ISR]
        B[Admin Pages<br/>CSR]
        C[Auth Pages<br/>CSR]
    end
    
    subgraph "Backend (Laravel)"
        D[API Routes<br/>/api/*]
        E[Controllers]
        F[Middleware<br/>Auth + Role Check]
        G[Models<br/>Eloquent ORM]
    end
    
    subgraph "Data Layer"
        H[(MySQL<br/>users, posts)]
        I[File Storage<br/>/storage/app/public/posts/]
    end
    
    A -->|fetch| D
    B -->|fetch| D
    C -->|POST| D
    
    D --> F
    F --> E
    E --> G
    G --> H
    
    E -->|upload/retrieve| I
    
    style A fill:#e1f5ff
    style B fill:#fff4e1
    style C fill:#e1f5ff
    style D fill:#ffe1e1
    style H fill:#f0f0f0
    style I fill:#f0f0f0
```

---

## Summary

**What we decided:**
- Monolithic Laravel + Next.js architecture
- Session-based auth with role-based access control
- Simple database schema (users, posts)
- RESTful API with clear public/admin separation
- Local file storage for images
- Dark/light mode via next-themes

**What we deferred:**
- Caching, queues, API versioning, CDN, search, i18n

**What's still open:**
- HTML sanitization library choice
- Image processing strategy
- Slug generation approach
- Pagination method

**Next steps:**
1. Set up Laravel project with Sanctum
2. Set up Next.js project with shadcn/ui
3. Create database migrations
4. Implement auth flow
5. Build post CRUD
6. Add dark/light mode
7. Deploy to production

---

**Status:** Ready for implementation. All critical decisions made. Open questions can be resolved during development.
