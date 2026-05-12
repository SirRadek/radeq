# Website Example Catalog Design

## Goal

Turn the foreground examples into a focused catalog of website layouts. The homepage should show only website-like examples, and each selected example/style combination should link to a dedicated static layout page.

## Scope

This replaces the current mixed proof/demo framing with a clear website-example system. Non-website capabilities such as AI, document conversion, data processing, and support remain available as follow-up services or maintenance options, but they should not be foreground examples on the homepage.

## Homepage Model

The homepage `#matrix` section becomes the primary chooser for website examples. It keeps the current dark v2 visual system and the module/style interaction, but the visible examples are framed as website types:

- `E-shop / nabídka`
- `Blog / poradna`
- `Workflow / poptávkový tok`
- `Správa / admin`

Each active example shows a model website preview, not project proof and not fake client performance. Copy uses qualitative language such as `co lze sledovat`, `co lze zlepšit`, `co lze dlouhodobě spravovat`, and avoids unverified percentages, exact counts, scores, or case-study wording.

The active preview includes links:

- `Otevřít detail ukázky`
- `Zobrazit všechny styly`

## Detail Routes

Use Czech, diacritic-free URL slugs for the primary site:

```text
/ukazky/eshop/hrave-retro
/ukazky/eshop/cisty-moderni
/ukazky/eshop/futuristicky
/ukazky/eshop/robustni-pracovni
/ukazky/blog/hrave-retro
/ukazky/workflow/hrave-retro
/ukazky/admin/hrave-retro
```

Each module has all four styles. English routes mirror the same structure under `/en/examples/...`.

Astro should generate these routes statically with `getStaticPaths()` from the matrix data, not with manually duplicated `.astro` files.

## Detail Page Content

Each layout page shows:

- Back link to homepage examples.
- The selected module/style title.
- A large browser-style preview of the model website layout.
- Links or controls for the other three styles of the same module.
- Sections:
  - `Co ukázka řeší`
  - `Rozložení stránky`
  - `Co lze sledovat`
  - `Co lze dlouhodobě spravovat`
- CTA: `Chci podobný web`

The route page should feel like a layout example, not a marketing claim. It may show realistic UI labels, navigation, forms, lists, content areas, dashboards, or shop offer blocks, but all outcomes stay qualitative and framed as possible improvements or checks.

## Data Model

`styleMatrix.ts` remains the single source of truth for website examples. It should expose:

- Stable module slugs: `eshop`, `blog`, `workflow`, `admin`.
- Stable style slugs: `hrave-retro`, `cisty-moderni`, `futuristicky`, `robustni-pracovni`.
- Route helpers for Czech and English paths.
- A generated list of all module/style route combinations.
- Localized labels and copy for both homepage and detail pages.

The existing internal `ModuleId` values can remain if that keeps the change smaller, but user-facing labels and routes must use the new website example names. If `service-landing` remains internally, it must present as `workflow` in URLs and user-facing copy.

## Component Plan

Extract the current matrix preview renderer from `StyleMatrixSimulator.tsx` into a reusable component used by:

- Homepage active preview.
- Generated layout detail pages.

Create a route layout for the generated examples rather than overloading the existing proof/demo route layout. The new route layout needs matrix style tokens so each style page can look like the selected style.

## Testing

Add tests that verify:

- Every module/style/locale combination has a generated route.
- Homepage example links point to `/ukazky/...` paths.
- The homepage foreground examples are website examples only.
- Detail pages render the selected style and links to other styles.
- No fake concrete metric values appear in website example data.

## Route Decision

Use Czech URL routes as the primary route family:

```text
/ukazky/<typ-webu>/<styl>
```

English routes remain localized under:

```text
/en/examples/<website-type>/<style>
```
