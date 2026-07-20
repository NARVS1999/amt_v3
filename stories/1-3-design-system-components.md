## Parent

Epic 1 — Public Content Discovery (docs/epics.md#L146-L163)

## What to build

Build the design system foundation and reusable UI component library. Install remaining shadcn/ui components (Button, Input, Badge, Card, Dialog, Table, Pagination). Apply the Retro Japanese Newspaper aesthetic: configure Playfair Display (headlines), Noto Serif (body), and Inter (UI) fonts; set up the vermillion accent palette with exact hex values from DESIGN.md; apply sharp 2px border radius (rounded-sm); create typography utility classes for all 7 levels (display-lg/md/sm, body-lg/md, label-caps, caption). Build the theme toggle component (moon/sun icons, 24x24px, connected to next-themes). Create the public layout shell with header (masthead, "The Daily Dispatch" subtitle, edition bar "Vol. 26 · No. 201", login link, theme toggle) and footer (seigaiha wave pattern, hanko seal, vermillion bookend bars). Create Stamp component (vermillion border, -3deg rotation) for "Lead Story" and "WARNING" badges. Ensure all components reference CSS custom properties so dark/light mode works.

## Acceptance criteria

- [ ] All shadcn/ui components (Button, Input, Badge, Card, Dialog, Table, Pagination) installed and styled per DESIGN.md
- [ ] Three font families configured: Playfair Display (headlines), Noto Serif (body), Inter (UI)
- [ ] Typography utility classes exist: text-display-lg/md/sm, text-body-lg/md, text-label-caps, text-caption
- [ ] Theme toggle component renders, switches dark/light, persists preference via next-themes
- [ ] Public layout shell exists with header and footer, including vermillion bookend bars
- [ ] All components reference CSS custom properties; dark mode class toggling works
- [ ] Button variants: primary (ink fill, paper text, hover→vermillion), vermillion (vermillion fill, white text, for CTAs), secondary (transparent, rule-light border, cancel actions)
- [ ] Stamp component exists (vermillion border, -3deg rotation) for "Lead Story" and "WARNING"
- [ ] Footer has seigaiha wave pattern and hanko seal
- [ ] Header has "The Daily Dispatch" subtitle and "Vol. 26 · No. 201" edition bar
- [ ] Delete confirmation modal has "WARNING" stamp, no X button, closes via Cancel/backdrop/Escape only

## References

- **Epics**: UX-DR1 through UX-DR13 (entire design system), UX-DR20 (accessibility), FR-14 (theme toggle)
- **PRD**: FR-14 (theme toggle — localStorage, OS preference, instant switch, WCAG AA), FR-3 (responsive design), NFR-4 (CSS custom properties, dark class, WCAG AA)
- **DESIGN.md**: Full document — Colors (paper/ink/vermillion/rule with exact hex values), Typography (7 levels with exact px/weight/leading), Layout (12-column grid, max-w-6xl/4xl, spacing units), Elevation (paper-dark layering, inset shadow, no shadows on cards except hover:shadow-md), Shapes (2-4px radius), Components (btn-primary=ink, btn-vermillion, btn-secondary, input-newspaper, badge-published/draft, table-newspaper, stamp with -3deg, modal with WARNING stamp), Do's and Don'ts
- **EXPERIENCE.md**: Component Patterns (post card, theme toggle, pagination, stamp, confirmation dialog), Theme toggle (24x24px, moon↔sun, aria-label), Header+Footer layout, Keyboard (Tab, Enter, Esc), Accessibility (focus trap, labels, landmarks)
- **ARCHITECTURE.md**: AD-2 (shadcn/ui, Tailwind, next-themes), AD-6 (file structure for components/ui/), AD-8 (dark/light mode via next-themes, CSS variables), AD-10 (performance)

## Blocked by

None — scaffolding (story 1-1) is complete; next-themes and Tailwind CSS are configured.
