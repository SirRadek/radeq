# Web Preview Workbench Design

## Goal

Make the website examples section show more concrete UI outcomes and connect each example to audit, improvement, business rationale, and long-term care.

## Design

The existing `#matrix` section remains in the same page position and keeps the dark v2 visual language. The left side keeps the selectable example types. The right side becomes a larger browser-style workbench, visually closer to the project proof gallery: a top URL/status bar, a concrete mini UI preview, and a set of explanation panels.

Each selected example must answer four questions:

- `Co kontrolujeme`
- `Co se může zlepšit`
- `Proč je to důležité`
- `Dlouhodobá správa`

The preview should not be an abstract block diagram. It should look like a plausible real interface: navigation, hero, CTA, form, checklist, dashboard queue, offer grid, or content audit depending on the selected example. Style choices remain secondary and continue to influence accent, density, and preview mood.

## Scope

Modify the existing data and component structure instead of introducing a new section. Keep accessibility, keyboard interaction, localization, and responsive behavior intact. Update e2e coverage for the new content and visual structure.
