---
name: SimpleCMS — Retro Newspaper
status: final
description: A lightweight CMS with a retro Japanese newspaper aesthetic. Vermillion and cream palette, multi-column editorial layout, stamp motifs, and seigaiha wave patterns. Supports dark and light modes.
sources:
  - docs/prds/prd-simple-cms-2026-07-20/prd.md
  - docs/prds/prd-simple-cms-2026-07-20/mockups/index.html
  - docs/prds/prd-simple-cms-2026-07-20/mockups/shared.css
updated: 2026-07-20
colors:
  # Light Mode
  paper: '#F5F0E8'
  paper-dark: '#EDE7DA'
  ink: '#1A1A1A'
  ink-light: '#4A4A4A'
  vermillion: '#C41E3A'
  vermillion-dark: '#A01830'
  rule: '#1A1A1A'
  rule-light: '#B8B0A0'
  seal: '#C41E3A'
  # Dark Mode
  paper-dark-mode: '#1A1816'
  paper-dark-dark-mode: '#222019'
  ink-dark-mode: '#E8E0D0'
  ink-light-dark-mode: '#A89E8E'
  vermillion-dark-mode: '#E8405A'
  vermillion-dark-dark-mode: '#C41E3A'
  rule-dark-mode: '#3A3630'
  rule-light-dark-mode: '#2E2B26'
  seal-dark-mode: '#E8405A'
typography:
  display-lg:
    fontFamily: 'Playfair Display'
    fontSize: 56px
    fontWeight: '900'
    lineHeight: '1.0'
    letterSpacing: '-0.02em'
  display-md:
    fontFamily: 'Playfair Display'
    fontSize: 32px
    fontWeight: '900'
    lineHeight: '1.1'
  display-sm:
    fontFamily: 'Playfair Display'
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: 'Noto Serif'
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: 'Noto Serif'
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-caps:
    fontFamily: 'Inter'
    fontSize: 10px
    fontWeight: '700'
    lineHeight: '1.4'
    letterSpacing: '0.15em'
    textTransform: 'uppercase'
  caption:
    fontFamily: 'Inter'
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.4'
rounded:
  sm: 2px
  DEFAULT: 4px
  md: 6px
  lg: 8px
  full: 9999px
spacing:
  unit: 8px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
  editorial-gap: 48px
components:
  btn-primary:
    background: '{colors.ink}'
    foreground: '{colors.paper}'
    border: '1px solid {colors.ink}'
    radius: '{rounded.sm}'
    padding: '0.5rem 1.5rem'
    font: '{typography.label-caps}'
    hover:
      background: '{colors.vermillion}'
      border-color: '{colors.vermillion}'
      foreground: 'white'
  btn-vermillion:
    background: '{colors.vermillion}'
    foreground: 'white'
    border: '1px solid {colors.vermillion}'
    radius: '{rounded.sm}'
    padding: '0.5rem 1.5rem'
    font: '{typography.label-caps}'
    hover:
      background: '{colors.vermillion-dark}'
      border-color: '{colors.vermillion-dark}'
  btn-secondary:
    background: 'transparent'
    foreground: '{colors.ink}'
    border: '1px solid {colors.rule-light}'
    radius: '{rounded.sm}'
    padding: '0.5rem 1.5rem'
    font: '{typography.label-caps}'
    hover:
      background: '{colors.paper-dark}'
      border-color: '{colors.ink}'
  input-newspaper:
    background: '{colors.paper}'
    border: '1px solid {colors.rule-light}'
    foreground: '{colors.ink}'
    radius: '{rounded.sm}'
    padding: '0.5rem 0.75rem'
    font: '{typography.body-md}'
    focus:
      border-color: '{colors.vermillion}'
  badge-published:
    background: '{colors.vermillion}'
    foreground: 'white'
    font: '{typography.label-caps}'
    padding: '0.125rem 0.5rem'
  badge-draft:
    background: '{colors.paper-dark}'
    foreground: '{colors.ink-light}'
    border: '1px solid {colors.rule-light}'
    font: '{typography.label-caps}'
    padding: '0.125rem 0.5rem'
  stamp:
    border: '2px solid {colors.vermillion}'
    foreground: '{colors.vermillion}'
    font: '{typography.label-caps}'
    transform: 'rotate(-3deg)'
  modal-overlay:
    background: '{colors.ink}'
    opacity: '0.5'
  modal-container:
    background: '{colors.paper}'
    border: '2px solid {colors.rule}'
    radius: '{rounded.sm}'
    padding: '1.5rem (mobile) / 2rem (desktop)'
    maxWidth: '28rem (max-w-md)'
    shadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
  modal-stamp:
    component: '{components.stamp}'
    text: 'WARNING'
    marginBottom: '1rem'
  modal-title:
    font: '{typography.display-sm}'
    marginBottom: '0.75rem'
  modal-post-title:
    font: '{typography.display-sm}'
    foreground: '{colors.vermillion}'
    marginBottom: '1rem'
  modal-body:
    font: '{typography.body-md}'
    foreground: '{colors.ink-light}'
    marginBottom: '1.5rem'
---

## Brand & Style

SimpleCMS adopts a **Retro Japanese Newspaper** aesthetic — a deliberate fusion of mid-century print journalism with the disciplined restraint of Japanese design philosophy. The visual language evokes the feeling of holding a freshly printed 新聞 (shinbun): dense information architecture, strong vertical and horizontal rule lines, vermillion accent stamps, and the quiet authority of editorial typography.

The style is **Editorial Density** meets **Wabi-Sabi**. It prioritizes information hierarchy through typographic weight and rule-based structure rather than color or decoration. The vermillion accent is used sparingly — like a hanko seal — to mark what matters. The cream paper background and dark ink create a warm, readable surface that reduces eye strain during long reading sessions.

The brand voice is **authoritative but approachable** — like a seasoned editor who respects the reader's intelligence. Microcopy uses newspaper terminology ("dispatches," "press room," "editions") to reinforce the editorial metaphor without becoming precious or gimmicky.

## Colors

The palette is rooted in traditional newspaper printing and Japanese design sensibilities.

**Light Mode:**
- **Paper (`#F5F0E8`)** — The primary canvas. A warm, aged cream that evokes newsprint without the yellowing. Reduces eye strain compared to pure white.
- **Paper Dark (`#EDE7DA`)** — Secondary surfaces, table headers, footer backgrounds. Creates subtle tonal layering against the primary paper.
- **Ink (`#1A1A1A`)** — Primary text color. Not pure black, but a soft, warm black that reads as "printed" rather than "digital."
- **Ink Light (`#4A4A4A`)** — Secondary text, metadata, captions. Provides hierarchy without harsh contrast.
- **Vermillion (`#C41E3A`)** — The brand accent. Used for stamps, badges, links on hover, and the top/bottom decorative bars. Inspired by traditional Japanese vermillion ink (朱色).
- **Vermillion Dark (`#A01830`)** — Hover states for vermillion elements. Provides depth without shifting hue.
- **Rule (`#1A1A1A`)** — Strong structural borders (masthead, section dividers). Same as ink for visual consistency.
- **Rule Light (`#B8B0A0`)** — Subtle borders, table cell dividers. Creates structure without dominating the layout.

**Dark Mode:**
- **Paper (`#1A1816`)** — Dark canvas. A warm, deep charcoal with brown undertones.
- **Paper Dark (`#222019`)** — Secondary surfaces in dark mode.
- **Ink (`#E8E0D0`)** — Light text on dark background. Warm off-white, not pure white.
- **Ink Light (`#A89E8E`)** — Secondary text in dark mode.
- **Vermillion (`#E8405A`)** — Brighter vermillion for dark mode to maintain contrast.
- **Rule (`#3A3630`)** — Structural borders in dark mode.
- **Rule Light (`#2E2B26`)** — Subtle borders in dark mode.

**Usage rules:**
- Vermillion is used sparingly — never more than 10% of the visual surface. It marks what matters: published badges, active navigation, hover states, the top/bottom decorative bars.
- Paper and ink are the workhorses. 90% of the interface is paper + ink + rule-light.
- Dark mode is not an inversion — it's a reinterpretation. The warm undertones are preserved; only the luminance shifts.

## Typography

Typography is the primary vehicle for hierarchy and brand expression.

- **Playfair Display** is the voice of the masthead and headlines. Its high-contrast serifs and dramatic weight (900) create the bold, authoritative presence of a newspaper front page. Used for: masthead logo, post titles, section headers, stat numbers.
- **Noto Serif** is the voice of the content. Its readability at small sizes and elegant proportions make it ideal for body text, article content, and post excerpts. It pairs with Playfair Display without competing.
- **Inter** is the voice of the interface. Used for navigation, labels, buttons, metadata, and all UI chrome. Its clean sans-serif forms provide a functional counterpoint to the editorial serifs.

**Typographic hierarchy:**
- Masthead: `display-lg` (56px, Playfair Display Black) — the brand moment
- Post titles: `display-md` (32px) or `display-sm` (24px) depending on context
- Body text: `body-lg` (18px) or `body-md` (16px) — always serif
- Labels: `label-caps` (10px, Inter Bold, uppercase, 0.15em tracking) — the "newspaper metadata" feel
- Captions: `caption` (12px, Inter) — image captions, timestamps

**Rules:**
- Labels are ALWAYS uppercase with wide tracking. This creates the "newspaper metadata" aesthetic.
- Body text is ALWAYS serif. Never use sans-serif for long-form content.
- Display typography is reserved for headlines and stat numbers. Don't use it for emphasis in body text.

## Layout & Spacing

The layout employs a **Multi-Column Editorial Grid** inspired by newspaper front pages. The landing page uses a 12-column grid with asymmetrical content blocks (7-col hero text + 5-col hero image, then 3-col post grid). The admin interface uses a sidebar + main content pattern.

**Grid structure:**
- Maximum content width: `max-w-6xl` (1152px) for landing page, `max-w-4xl` (896px) for post detail, `max-w-6xl` for admin.
- Landing page: 12-column grid. Hero section uses 7/5 split. Post grid uses 3 equal columns on desktop, 2 on tablet, 1 on mobile.
- Admin: Sidebar (192px fixed on `lg+`) + flexible main content area.
- Post detail: Single column, `max-w-4xl`, centered.

**Spacing:**
- `editorial-gap` (48px) between major sections on landing page.
- `gutter` (24px) between grid columns.
- `margin-mobile` (16px) side padding on mobile, `margin-desktop` (32px) on desktop.
- Generous vertical padding in cards (16-20px) to create breathing room in dense layouts.

**Responsive behavior:**
- Desktop (1024px+): Full multi-column layouts, sidebar visible in admin.
- Tablet (768px–1023px): Post grid collapses to 2 columns, admin sidebar collapses to icons or becomes a sheet.
- Mobile (<768px): Single column everywhere. Tables become card stacks. Sidebar becomes a hamburger menu.

## Elevation & Depth

Depth is communicated through **Tonal Layering** and **Rule-Based Structure** rather than shadows.

- **Surfaces:** Paper-dark against paper creates subtle layering (table headers, footer sections). No drop shadows on cards — borders define containment.
- **Borders:** 1px rule-light for cell dividers, 2px rule for major section breaks. The masthead has a 2px bottom border in `rule` color to anchor the page.
- **Aged edge effect:** A subtle inset box-shadow (`inset 0 0 30px rgba(0,0,0,0.05)`) on the main content area creates the feeling of aged paper edges. In dark mode, this intensifies to `0.2` opacity.
- **Hover states:** Cards use `hover:shadow-md` for a subtle lift. Images use `hover:scale-105` for a gentle zoom. No aggressive elevation changes.

**Decorative elements:**
- **Seigaiha (wave) pattern:** Used in footer backgrounds and section dividers. A traditional Japanese wave pattern rendered as an SVG with low opacity (0.3 light, 0.5 dark). Adds texture without noise.
- **Paper texture:** A subtle 4x4px SVG noise overlay on the body creates the feeling of physical paper. Nearly invisible, but adds tactile warmth.
- **Vermillion bars:** 1px solid vermillion bars at the very top and bottom of every page. A visual "bookend" that frames the content.

## Shapes

The shape language is **Sharp (2px–4px)**. Unlike modern rounded UI, SimpleCMS uses tight corners to evoke the precision of print layout.

- Buttons, inputs, badges: `rounded-sm` (2px) — crisp, not pillowy.
- Cards, images: `rounded-sm` or `rounded` (4px) — subtle softening.
- Stamp element: `rounded-full` for the circular hanko seal in the footer.
- No large rounded corners (8px+) anywhere — the aesthetic is editorial precision, not consumer-app friendliness.

## Components

- **Buttons:** Three variants. `btn-primary` (ink fill, paper text) for standard actions. `btn-vermillion` (vermillion fill, white text) for primary CTAs like "New Post." `btn-secondary` (transparent, rule-light border) for cancel/tertiary actions. All use `label-caps` typography. Hover transitions are instant (0.2s).
- **Inputs:** `input-newspaper` — paper background, rule-light border, serif font. Focus state transitions border to vermillion. Placeholder text is ink-light at 60% opacity.
- **Badges:** Two variants. `badge-published` (vermillion fill, white text) for published posts. `badge-draft` (paper-dark fill, ink-light text, rule-light border) for drafts. Both use `label-caps` typography.
- **Tables:** `table-newspaper` — full width, border-collapse, serif body text. Headers use paper-dark background with 2px rule bottom border. Rows have 1px rule-light dividers. On mobile, tables transform into card stacks with labeled fields.
- **Cards:** Post cards on the landing page use 1px rule-light borders. Images have `hover:scale-105` with 0.5s duration. Titles use `display-sm`, excerpts use `body-md` in ink-light. No shadows by default — shadows appear only on hover.
- **Stamp:** The `stamp` component is a vermillion-bordered box with -3deg rotation. Used for "Lead Story" badges and the circular hanko seal in the footer. Creates the "official seal" aesthetic.
- **Navigation:** Admin sidebar uses 1px rule-light borders between items. Active item has paper-dark background and vermillion text. Inactive items are ink-light with hover to paper-dark.
- **Theme toggle:** A small button (24px × 24px) in the header. Shows a moon icon in light mode, sun icon in dark mode. No label — the icon is self-explanatory.
- **Delete Confirmation Modal:** A centered modal dialog for destructive actions. Structure: semi-transparent ink backdrop (50% opacity), paper container with 2px rule border, vermillion "WARNING" stamp at top, `display-sm` title ("Delete Post"), `body-md` message text, the post title highlighted in vermillion `display-sm`, and two action buttons (Cancel as `btn-secondary`, Delete as `btn-vermillion`). Max width `max-w-md` (28rem). Padding `p-6` on mobile, `p-8` on desktop. Closes via: Cancel button, backdrop click, or Escape key. Focus is trapped within the modal while open.

## Do's and Don'ts

| Do | Don't |
|---|---|
| Use vermillion sparingly — for stamps, badges, hover states, and the top/bottom bars | Use vermillion for large background areas or primary buttons (except "New Post" CTA) |
| Keep labels uppercase with wide tracking (0.15em) | Use lowercase labels or tight tracking |
| Use serif fonts (Playfair Display, Noto Serif) for all content and headlines | Use sans-serif for body text or long-form content |
| Maintain the multi-column editorial grid on desktop | Use single-column layouts on desktop (reserve for mobile) |
| Use the seigaiha pattern for footer backgrounds and section dividers | Use the pattern for card backgrounds or large surface areas |
| Keep corners sharp (2px–4px) | Use large rounded corners (8px+) or pill shapes |
| Use the stamp component for editorial emphasis (lead story, hanko seal) | Use the stamp for every badge or label |
| Respect the paper texture — let it be subtle | Overlay additional textures or gradients |
| Use dark mode as a reinterpretation, not an inversion | Simply invert colors — preserve warm undertones |
| Use newspaper terminology in microcopy ("dispatches," "press room") | Use generic SaaS terminology ("items," "dashboard") |
