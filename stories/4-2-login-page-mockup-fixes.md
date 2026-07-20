# Story 4.2: Login Page Mockup Fidelity Fixes

Status: ready-for-dev

## Story

As a registered user,
I want the login page to match the prototype mockup exactly with correct colors and hover behavior,
so that the newspaper aesthetic is consistent and buttons respond correctly on interaction.

## Acceptance Criteria

1. Login page renders with correct colors (ink `#1A1A1A`, paper `#F5F0E8`, vermillion `#C41E3A`, rule `#1A1A1A`, rule-light `#B8B0A0`) — matching the mockup at `docs/prds/prd-simplecms-2026-07-20/mockups/login.html`
2. "Sign In" button (`btn-primary` variant) on hover transitions background from ink to vermillion, matching `shared.css:134-152` hover behavior
3. Masthead link "SimpleCMS" in `(auth)/layout.tsx` has no `hover:text-vermillion` — only the "CMS" `<span>` is vermillion (static), matching mockup logo behavior
4. "Press Room" stamp shows only its intended `border-2 border-vermillion` — no extra vermillion lines from focus rings or inherited styles
5. "Login" `<h1>` heading shows only `text-ink` — no vermillion lines, underlines, or focus rings
6. All other pages (register, admin posts, admin users, landing, post detail) are visually unbroken after the fix — verify with `npm run build` and visual inspection
7. Frontend tests pass: `cd frontend && npm run lint && npx tsc --noEmit && npm test && npx next build`

## Root Cause

### Bug 1: Custom color tokens not registered in `@theme` block

**File:** `frontend/app/globals.css:6-31`

In Tailwind v4, utility classes like `bg-ink`, `text-paper`, `border-vermillion` are **only generated** when the color is registered in the `@theme` block with a `--color-` prefix. The current `@theme inline` block registers standard tokens (`--color-primary`, `--color-accent`, etc.) but **not** the custom semantic names (`ink`, `paper`, `vermillion`, `rule`).

The CSS variables exist in `:root` (globals.css:93-113), but `:root` alone does NOT create utility classes in Tailwind v4. Per the official docs: *"Use `@theme` when you want a design token to map directly to a utility class, and use `:root` for defining regular CSS variables that shouldn't have corresponding utility classes."*

As a result, ALL 89+ `bg-*`, 100+ `text-*`, and 76+ `border-*` usages across the entire frontend produce no styling — colors render as browser defaults (usually transparent backgrounds, black text).

**Fix:** Add `--color-ink`, `--color-paper`, `--color-vermillion`, `--color-rule` and their variants to the `@theme inline` block, pointing to the existing CSS variables.

### Bug 2: Masthead link has unwanted hover vermillion

**File:** `frontend/app/(auth)/layout.tsx:21`

The masthead `<Link>` has `hover:text-vermillion` which makes "Simple" turn vermillion on hover. The mockup only has the "CMS" `<span>` in vermillion text — the "Simple" part should remain ink at all times.

**Fix:** Remove `hover:text-vermillion` from the masthead Link's className.

## Tasks / Subtasks

- [ ] Fix Bug 1: Register custom color tokens in `@theme inline` block (AC: 1, 2)
  - [ ] Edit `frontend/app/globals.css` `@theme inline` block — add `--color-ink`, `--color-ink-light`, `--color-paper`, `--color-paper-dark`, `--color-vermillion`, `--color-vermillion-dark`, `--color-rule`, `--color-rule-light`, `--color-seal` all pointing to `var(--...)` references (e.g., `--color-ink: var(--ink)`)
  - [ ] Verify `bg-ink`, `text-paper`, `border-vermillion`, `hover:bg-vermillion` generate correct CSS in the build output
- [ ] Fix Bug 2: Remove masthead hover vermillion (AC: 3)
  - [ ] Edit `frontend/app/(auth)/layout.tsx:21` — remove `hover:text-vermillion` from the `<Link>` className
- [ ] Verify login page matches mockup visually (AC: 1, 2, 4, 5)
  - [ ] Open `http://localhost:3000/login`
  - [ ] Compare against `docs/prds/prd-simplecms-2026-07-20/mockups/login.html`
  - [ ] Verify "Sign In" button hover shows vermillion background
  - [ ] Verify no extra vermillion lines on "Login" heading or "Press Room" stamp
- [ ] Verify all other pages unbroken (AC: 6)
  - [ ] Check register, admin pages, landing page, post detail for correct colors
- [ ] Run frontend verification suite (AC: 7)
  - [ ] `cd frontend && npm run lint`
  - [ ] `cd frontend && npx tsc --noEmit`
  - [ ] `cd frontend && npm test`
  - [ ] `cd frontend && npx next build`

## Dev Notes

### Tailwind v4 Theme Registration (Critical Knowledge)

From official Tailwind v4 docs (tailwindcss.com/docs/theme):

> Theme variables are special CSS variables defined using the `@theme` directive that influence which utility classes exist in your project.
>
> For example, you can add a new color to your project by defining a theme variable like `--color-mint-500`:
> ```css
> @theme {
>   --color-mint-500: oklch(0.72 0.11 178);
> }
> ```
> Now you can use utility classes like `bg-mint-500`, `text-mint-500`, or `fill-mint-500` in your HTML.

> Defining regular CSS variables with `:root` can still be useful (...) when you want to define a variable that isn't meant to be connected to a utility class. Use `@theme` when you want a design token to map directly to a utility class, and use `:root` for defining regular CSS variables that shouldn't have corresponding utility classes.

The `inline` keyword in `@theme inline` means the theme variable values are inlined into generated utility classes rather than referenced via `var()`. This is the correct approach when referencing other CSS variables.

### Exact Fix for `globals.css`

The `@theme inline` block (lines 6-31) needs these additional entries inserted **after** the existing `--color-ring: var(--vermillion)` line:

```css
--color-ink: var(--ink);
--color-ink-light: var(--ink-light);
--color-paper: var(--paper);
--color-paper-dark: var(--paper-dark);
--color-vermillion: var(--vermillion);
--color-vermillion-dark: var(--vermillion-dark);
--color-rule: var(--rule);
--color-rule-light: var(--rule-light);
--color-seal: var(--seal);
```

**Do NOT remove** the existing `:root` and `.dark` variable definitions (globals.css:93-113) — those remain as the actual color values. The `@theme` registrations reference them.

**Do NOT change** existing theme entries like `--color-primary`, `--color-accent` — those are used by shadcn/ui components and work correctly.

### Files to Modify

| File | Action | Lines | Description |
|------|--------|-------|-------------|
| `frontend/app/globals.css` | UPDATE | `@theme inline` block (~L30) | Add 9 `--color-*` entries for custom tokens |
| `frontend/app/(auth)/layout.tsx` | UPDATE | L21 | Remove `hover:text-vermillion` from masthead Link |

### Full Scope of Affected Components (App-Wide)

The `@theme` registration fix affects **the entire frontend** — not just login. All these components use the unregistered tokens:

- **UI Components:** `button.tsx`, `input.tsx`, `badge.tsx`, `stamp.tsx`, `card.tsx`, `table.tsx`, `pagination.tsx`, `dialog.tsx`
- **Layout Components:** `header.tsx`, `footer.tsx`, `admin-header.tsx`, `admin-sidebar.tsx`, `theme-toggle.tsx`
- **Feature Components:** `post-card.tsx`, `image-upload.tsx`, `rich-text-editor.tsx`
- **Pages:** login, register, landing, post-detail, admin-posts, admin-create, admin-edit, admin-users

This is expected and correct — the theme registration makes ALL of them work.

### What NOT to Break

- Do NOT change the `:root` / `.dark` CSS variable definitions (keep `--ink`, `--paper`, etc. as-is)
- Do NOT change `border-rule` → `border-rule-light` class names in any component — the theme registration makes them work
- Do NOT remove `@theme inline` — the `inline` keyword is intentional for referencing CSS variables
- Do NOT add the `--color-` registrations to `:root` — they go in the `@theme inline` block
- Do NOT convert existing semantic class names to Tailwind's standard colors (e.g., don't change `bg-ink` to `bg-primary`)

### Testing

- Frontend verification order: `lint` → `typecheck` → `test` → `build`
- Visual verification: Compare login page against `docs/prds/prd-simplecms-2026-07-20/mockups/login.html`
- Use browser DevTools > Elements panel to inspect computed styles:
  - `.bg-ink` should show `background-color: #1A1A1A` (light) / `#E8E0D0` (dark)
  - `.text-paper` should show `color: #F5F0E8` (light) / `#1A1816` (dark)
  - `.border-vermillion` should show `border-color: #C41E3A` (light) / `#E8405A` (dark)
  - `.hover\:bg-vermillion:hover` should trigger vermillion background on hover

### Previous Story Intelligence (Story 4.1)

- Story 4.1 (`4-1-login-bug-fix.md`) identified two bugs: `SESSION_DOMAIN=null` string (backend) and missing `X-XSRF-TOKEN` header (frontend)
- 4.1 was implemented as commit `7909968` and is complete
- The CSS color registration issue is independent of those fixes — it's a frontend-only Tailwind configuration bug
- Testing quirk from 4.1: Frontend tests in Vitest with happy-dom won't catch CSS styling issues since happy-dom doesn't compute Tailwind-generated styles

### Anti-patterns to Avoid

- **Do not** remove `:root` CSS variable definitions — they are still needed as the actual color values referenced by `@theme`
- **Do not** convert all components to use `bg-primary`/`text-accent` instead of semantic names — the semantic names (`bg-ink`, `text-paper`) are intentional for the design system
- **Do not** add a `tailwind.config.js` — Tailwind v4 uses CSS-based config (`@theme` in `globals.css`)
- **Do not** add the same `--color-` registrations in multiple places — `@theme inline` in `globals.css` is the single source of truth

### Git Intelligence

Last 5 commits in order:
1. `7909968` — feat: implement story 4.1 (login bug fix)
2. `67bf58e` — feat: implement story 3.1 (design alignment prototype)
3. `ebfc8c7` — feat: implement story 2.6 (user management)
4. `48a1078` — feat: implement story 2.5 (post editing/publishing/deletion)
5. `e315338` — feat: implement story 2.4 (post creation flow)

The `67bf58e` (3.1) commit was supposed to align all pages to mockups, but missed the root cause — the missing `@theme` registrations. All visual alignment work in 3.1 assumed correct color rendering, but the colors were never working.

### References

- [Source: `frontend/app/globals.css:6-31`] — Current `@theme inline` block missing custom color tokens
- [Source: `frontend/app/globals.css:93-113`] — CSS variable definitions in `:root` and `.dark` (keep as-is)
- [Source: `frontend/app/(auth)/layout.tsx:21`] — `hover:text-vermillion` on masthead link (remove)
- [Source: `frontend/components/ui/button.tsx:11`] — Button `primary` variant using `hover:bg-vermillion`
- [Source: `docs/prds/prd-simplecms-2026-07-20/mockups/login.html`] — Prototype mockup (source of truth)
- [Source: `docs/prds/prd-simplecms-2026-07-20/mockups/shared.css:134-152`] — `btn-primary:hover` behavior
- [Source: `docs/ux-designs/ux-simplecms-2026-07-20/DESIGN.md`] — Design tokens and component specs
- [Source: `tailwindcss.com/docs/theme`] — Tailwind v4 `@theme` directive docs
- [Source: `stories/4-1-login-bug-fix.md`] — Previous story (login bug fixes)

## Dev Agent Record

### Agent Model Used

deepseek-v4-flash via BMad create-story workflow

### Debug Log References

Root cause analysis:
1. `frontend/app/globals.css:6-31` — `@theme inline` block has `--color-accent`, `--color-primary`, etc. but NOT `--color-ink`, `--color-paper`, `--color-vermillion`, `--color-rule`
2. `frontend/app/globals.css:93-113` — CSS variables `--ink`, `--paper`, `--vermillion`, `--rule` exist in `:root` but aren't registered in `@theme`
3. Tailwind v4 docs confirm: only `@theme`-registered `--color-*` tokens generate utility classes
4. 89+ `bg-*`, 100+ `text-*`, 76+ `border-*` usages across the entire codebase are affected
5. `frontend/app/(auth)/layout.tsx:21` — `hover:text-vermillion` on masthead link mismatches mockup

### Completion Notes List

- Story created under Epic 4 (Bug Fixes & Hardening)
- Root cause is missing color token registrations in `@theme inline` block
- Fix is app-wide — affects all components, not just login
- Second issue: masthead hover effect that doesn't match mockup
- Previous story 4.1 fixed authentication bugs (SESSION_DOMAIN, CSRF) — independent of this issue
- Story 3.1 (design alignment) attempted visual fixes but missed the root CSS configuration issue

### File List

- `stories/4-2-login-page-mockup-fixes.md` — this story
- `stories/sprint-status.yaml` — updated with story status
