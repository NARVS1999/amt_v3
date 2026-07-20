## Parent

Epic 1 — Public Content Discovery (docs/epics.md#L146-L163)

## What to build

Build the design system foundation and reusable UI component library. Install remaining shadcn/ui components (Button, Input, Badge, Card, Dialog, Table, Pagination). Apply the Retro Japanese Newspaper aesthetic: configure Playfair Display (headlines), Noto Serif (body), and Inter (UI) fonts; set up the vermillion accent palette; apply sharp 2-4px border radius; create the editorial 12-column grid. Build the theme toggle component (moon/sun icons, connected to next-themes). Create the public layout shell with header and footer. Ensure all components reference CSS custom properties so dark/light mode works.

## Acceptance criteria

- [ ] All shadcn/ui components (Button, Input, Badge, Card, Dialog, Table, Pagination) installed and styled per DESIGN.md
- [ ] Three font families configured: Playfair Display (headlines), Noto Serif (body), Inter (UI)
- [ ] Theme toggle component renders, switches dark/light, persists preference via next-themes
- [ ] Public layout shell exists with header and footer
- [ ] All components reference CSS custom properties; dark mode class toggling works
- [ ] Base button variants exist: primary (vermillion), secondary, and danger

## Blocked by

None — scaffolding (story 1-1) is complete; next-themes and Tailwind CSS are configured.
