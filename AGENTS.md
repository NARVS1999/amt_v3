# SimpleCMS — Agent Guide

## Project Structure

Monorepo with `backend/` (Laravel 11, PHP 8.2+) and `frontend/` (Next.js 16, React 19).
Auth: Laravel Sanctum session-based (SPA). UI: shadcn/ui + Tailwind CSS v4 + next-themes.

## Commands

| Scope | Action | Command |
|-------|--------|---------|
| Backend | Test all | `cd backend && php vendor/bin/phpunit` |
| Backend | Test single file | `php vendor/bin/phpunit tests/Feature/AuthTest.php` |
| Frontend | Test all | `cd frontend && npm test` |
| Frontend | Lint | `cd frontend && npm run lint` |
| Frontend | Typecheck | `cd frontend && npx tsc --noEmit` |
| Frontend | Build | `cd frontend && npx next build` |
| Root | Run both test suites | `cd backend && php vendor/bin/phpunit; cd ../frontend && npm test` |

Order: `lint -> typecheck -> test -> build`. Run both suites before commit.

## Testing Quirks

- **Sanctum SPA tests require `statefulJson` helper.** Each test file duplicates `private function statefulJson(...)` that sets `Origin: http://localhost:3000` header. Without it, Sanctum's `EnsureFrontendRequestsAreStateful` middleware won't start the session.
- **PHPUnit uses SQLite in-memory** (`DB_CONNECTION=sqlite`, `DB_DATABASE=:memory:`). Session driver is `array`. Use `RefreshDatabase` trait.
- **Vitest uses happy-dom** (not jsdom). Setup file: `lib/test-setup.ts`. Aliases: `@` → root dir.
- **User factory defaults to `viewer` role.** Use `User::factory()->admin()->create()` for admin users.

## Key Architecture

- **Routes:** Public (`GET /api/posts`), Auth (`POST /api/register|login|logout`), Admin (`/api/admin/*` — requires auth). Admin GET = viewer-accessible; POST/PUT/PATCH/DELETE = admin-only (via `EnsureUserIsAdmin` middleware, alias: `admin`).
- **Frontend routes:** `(public)/` (landing, post detail), `(auth)/` (login, register), `admin/` (all admin, protected by layout-level auth check).
- **Auth flow:** Frontend calls `GET /sanctum/csrf-cookie` then `POST /api/login` with `credentials: "include"`. Session is managed via httpOnly cookie.
- **Response format:** `{ "data": { ... }, "meta": { "current_page", "last_page", "per_page" } }` for paginated; `{ "data": { ... } }` for single; `{ "message": "...", "errors": { "field": [...] } }` for errors.
- **Database:** Two tables — `users` (email, password, role: admin/viewer) and `posts` (title, slug, body, featured_image, status: draft/published).

## Design Constraints

Retro Japanese newspaper aesthetic. Key rules:
- **Typography:** Labels ALWAYS `text-label-caps` (Inter, 10px, uppercase, 0.15em tracking). Body ALWAYS serif (`font-serif`). Headings use Playfair Display (`font-heading`).
- **Colors:** Light: paper `#F5F0E8`, ink `#1A1A1A`, vermillion `#C41E3A`. Dark: paper `#1A1816`, ink `#E8E0D0`, vermillion `#E8405A`. Use CSS variables (`--paper`, `--ink`, `--vermillion`).
- **Corners:** Sharp — `rounded-sm` (2px) only. No `rounded-lg` or `rounded-full` except stamp element.
- **Badges:** Published = `bg-vermillion text-white`. Draft = `bg-paper-dark text-ink-light border border-rule-light`.
- **Sidebar:** 192px fixed (`w-48`) on `md+`. Active: `bg-paper-dark text-vermillion`. Inactive: `text-ink-light hover:bg-paper-dark`. 1px rule-light borders between items.
- **Tables:** `bg-paper-dark border-b-2 border-rule` header. Rows: `border-b border-rule-light hover:bg-paper-dark`. Mobile: card-stack view (`md:hidden` / `hidden md:block`).
- **Microcopy:** "Press Room" (login), "New Account" (register), "Editor Dashboard" (admin subtitle), "View Site" (sidebar), "Latest Dispatches", "No dispatches yet."

## Newspaper Terminology Reference

| Use | Don't Use |
|-----|-----------|
| "Press Room" | "Admin Login" |
| "New Account" | "Sign Up" |
| "Editor Dashboard" | "Admin Panel" |
| "View Site" | "Frontend" |
| "Latest Dispatches" | "Recent Posts" |
| "The Daily Dispatch" | "Blog" |
| "Save as Draft" / "Save & Publish" | "Submit" |
| "No dispatches yet." | Generic empty state |

## Story Tracking

Stories live in `stories/` with status in `stories/sprint-status.yaml`. Flow: `backlog` → `ready-for-dev` → `in-progress` → `review` → `done`. After implementing a story, update sprint-status and commit with `feat: implement story X.Y - description`.

## Backend Test Pattern

```php
use RefreshDatabase;
private function statefulJson(string $method, string $uri, array $data = []): \Illuminate\Testing\TestResponse
{
    return $this->withHeader('Origin', 'http://localhost:3000')->json($method, $uri, $data);
}
// Authenticated admin: $this->actingAs($user); $response = $this->statefulJson('GET', '/api/admin/posts');
// Unauthenticated: $response = $this->statefulJson('GET', '/api/admin/posts');
```

## Button Component Quirk

The `Button` component does NOT support `asChild`. For Link-as-button, use `className={buttonVariants({ variant: "secondary", size: "sm" })}` on the `<Link>` directly.
