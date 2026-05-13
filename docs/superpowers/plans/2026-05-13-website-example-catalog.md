# Website Example Catalog Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the homepage foreground examples with a website-only catalog and add shareable detail pages for every website type and visual style.

**Architecture:** `src/data/styleMatrix.ts` remains the single source of truth for module/style copy, route slugs, and generated combinations. The homepage matrix and detail pages share one extracted React preview renderer, while Astro dynamic routes statically generate Czech and English URLs from matrix helpers.

**Tech Stack:** Astro 6 static routes, React island for the interactive matrix, Vitest for data contracts, Playwright for rendered homepage/detail verification.

---

## File Structure

- Modify `src/data/styleMatrix.ts`: add route slug helpers, update user-facing module copy to website-only labels, and keep qualitative preview values.
- Modify `src/lib/matrix.ts`: continue exposing preset/runtime helpers; no route ownership here.
- Create `src/components/MatrixPreviewScreen.tsx`: extracted reusable mock website renderer currently embedded in `StyleMatrixSimulator.tsx`.
- Modify `src/components/StyleMatrixSimulator.tsx`: use `MatrixPreviewScreen` and add links to the selected example detail and style list.
- Create `src/components/WebsiteExamples.astro`: static homepage catalog with four website types and links to style detail pages.
- Modify `src/pages/index.astro` and `src/pages/en/index.astro`: replace the old interactive demo gallery in the foreground with `WebsiteExamples`.
- Create `src/layouts/ExampleRouteLayout.astro`: simple route shell for shareable example pages.
- Create `src/pages/ukazky/[module]/[style].astro` and `src/pages/en/examples/[module]/[style].astro`: statically generated detail routes.
- Modify `src/styles/global.css`: add styles for matrix links, website catalog cards, and detail pages.
- Modify `tests/matrix.test.ts`: add route coverage and qualitative-value contracts.
- Modify `tests/i18n-content.test.ts`: adjust foreground example expectations away from old six demo items.
- Modify `tests/smoke.spec.ts`: verify homepage links and generated detail pages.

---

### Task 1: Route Contracts

**Files:**
- Modify: `tests/matrix.test.ts`
- Modify: `src/data/styleMatrix.ts`

- [ ] **Step 1: Write failing route tests**

```ts
import { getMatrixExamplePath, getMatrixExampleRoutes, getModuleOptions } from '../src/data/styleMatrix';

it('generates every website example route for Czech and English', () => {
  const csRoutes = getMatrixExampleRoutes('cs');
  const enRoutes = getMatrixExampleRoutes('en');

  expect(csRoutes).toHaveLength(16);
  expect(enRoutes).toHaveLength(16);
  expect(csRoutes.map((route) => route.path)).toContain('/ukazky/eshop/hrave-retro');
  expect(csRoutes.map((route) => route.path)).toContain('/ukazky/workflow/robustni-pracovni');
  expect(enRoutes.map((route) => route.path)).toContain('/en/examples/eshop/playful-retro');
  expect(enRoutes.map((route) => route.path)).toContain('/en/examples/admin/robust-work');
  expect(new Set([...csRoutes, ...enRoutes].map((route) => route.path)).size).toBe(32);
});

it('keeps homepage-facing modules website-only', () => {
  expect(getModuleOptions('cs').map((option) => option.label)).toEqual([
    'Blog / poradna',
    'Workflow / poptávkový tok',
    'Správa / admin',
    'E-shop / nabídka',
  ]);
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm run test -- tests/matrix.test.ts`

Expected: FAIL because `getMatrixExampleRoutes` and `getMatrixExamplePath` are not exported yet.

- [ ] **Step 3: Add route helpers and copy updates**

Add slug maps in `src/data/styleMatrix.ts`:

```ts
export type MatrixExampleModuleSlug = 'blog' | 'workflow' | 'admin' | 'eshop';
export type MatrixExampleStyleSlug =
  | 'hrave-retro'
  | 'cisty-moderni'
  | 'futuristicky'
  | 'robustni-pracovni'
  | 'playful-retro'
  | 'clean-modern'
  | 'future-facing'
  | 'robust-work';

export interface MatrixExampleRoute {
  locale: Locale;
  moduleSlug: MatrixExampleModuleSlug;
  styleSlug: MatrixExampleStyleSlug;
  path: string;
  preset: MatrixPreset;
}
```

Implement `getMatrixExamplePath(selection, locale)`, `getMatrixExampleRoutes(locale)`, and `getMatrixExampleRouteBySlugs(locale, moduleSlug, styleSlug)`.

- [ ] **Step 4: Run unit test**

Run: `npm run test -- tests/matrix.test.ts`

Expected: PASS.

---

### Task 2: Shared Preview Renderer

**Files:**
- Create: `src/components/MatrixPreviewScreen.tsx`
- Modify: `src/components/StyleMatrixSimulator.tsx`

- [ ] **Step 1: Move embedded preview code**

Move `PreviewMockup`, `PreviewHeader`, `PreviewActions`, `PreviewMetrics`, `PreviewChecks`, `PreviewPanels`, and `previewLabels` from `StyleMatrixSimulator.tsx` into `MatrixPreviewScreen.tsx`.

- [ ] **Step 2: Export the renderer**

```tsx
export default function MatrixPreviewScreen({
  preset,
  moduleId,
  locale,
}: {
  preset: MatrixPreset;
  moduleId: ModuleId;
  locale: Locale;
}) {
  // existing PreviewMockup body
}
```

- [ ] **Step 3: Add matrix detail links**

In `StyleMatrixSimulator.tsx`, compute:

```ts
const examplePath = getMatrixExamplePath(selection, locale);
const actionLabels = matrixExampleActionLabels[locale];
```

Render links near the preview browser:

```tsx
<div className="matrix-example-actions">
  <a href={examplePath}>{actionLabels.open}</a>
  <a href={`${examplePath}#styly`}>{actionLabels.styles}</a>
</div>
```

- [ ] **Step 4: Run tests**

Run: `npm run test -- tests/matrix.test.ts`

Expected: PASS.

---

### Task 3: Homepage Website Catalog

**Files:**
- Create: `src/components/WebsiteExamples.astro`
- Modify: `src/pages/index.astro`
- Modify: `src/pages/en/index.astro`
- Modify: `tests/i18n-content.test.ts`

- [ ] **Step 1: Update content expectations**

Change tests that assume six foreground demo items to assert the website example catalog is driven by four module options.

- [ ] **Step 2: Build catalog component**

`WebsiteExamples.astro` should render `section#demos` with four cards: e-shop, blog, workflow, admin. Each card includes a default detail link and four style links generated by `getMatrixExamplePath`.

- [ ] **Step 3: Replace homepage import**

Replace:

```astro
import DemoGallery from '../components/DemoGallery';
<DemoGallery locale={content.layout.lang} content={content.demos} client:visible={{ rootMargin: '200px' }} />
```

with:

```astro
import WebsiteExamples from '../components/WebsiteExamples.astro';
<WebsiteExamples locale={content.layout.lang} />
```

- [ ] **Step 4: Run unit tests**

Run: `npm run test -- tests/i18n-content.test.ts tests/matrix.test.ts`

Expected: PASS.

---

### Task 4: Static Detail Pages

**Files:**
- Create: `src/layouts/ExampleRouteLayout.astro`
- Create: `src/pages/ukazky/[module]/[style].astro`
- Create: `src/pages/en/examples/[module]/[style].astro`
- Modify: `src/styles/global.css`
- Modify: `tests/smoke.spec.ts`

- [ ] **Step 1: Write Playwright detail route expectations**

Add checks for `/ukazky/eshop/hrave-retro` and `/en/examples/admin/robust-work`:

```ts
await page.goto('/ukazky/eshop/hrave-retro');
await expect(page.getByRole('heading', { name: /E-shop/ })).toBeVisible();
await expect(page.getByRole('link', { name: 'Zobrazit všechny styly' })).toHaveAttribute('href', '#styly');
await expect(page.locator('[data-preview-screen]')).toHaveAttribute('data-module', 'eshop-offers');
await expect(page.getByText('Co lze dlouhodobě spravovat')).toBeVisible();
```

- [ ] **Step 2: Create route layout**

`ExampleRouteLayout.astro` imports global CSS, sets language/meta/title, and wraps slot content in a shell that accepts a CSS variable string.

- [ ] **Step 3: Create dynamic pages**

Both dynamic routes call `getMatrixExampleRoutes(locale)` in `getStaticPaths()` and pass `{ route }` as props.

- [ ] **Step 4: Render detail content**

Each detail page renders back link, selected title, browser-style preview, `#styly` style links, lifecycle sections, design details, and CTA to `/#terminal` or `/en/#terminal`.

- [ ] **Step 5: Run Playwright target**

Run: `npm run test:e2e -- tests/smoke.spec.ts`

Expected: PASS.

---

### Task 5: Verification And Commit

**Files:**
- All modified files

- [ ] **Step 1: Run full verification**

Run:

```bash
npm run typecheck
npm run test
npm run build
```

Expected: all commands pass.

- [ ] **Step 2: Browser verify local page**

Open `http://127.0.0.1:4322/`, inspect the homepage catalog, and open `/ukazky/eshop/hrave-retro`.

- [ ] **Step 3: Commit**

```bash
git add docs/superpowers/plans/2026-05-13-website-example-catalog.md src tests
git commit -m "feat: add website example catalog"
```

---

## Self-Review

- Spec coverage: homepage foreground examples, detail links, CZ/EN generated routes, qualitative copy, lifecycle sections, and long-term care are covered.
- Placeholder scan: no task depends on unspecified TODO work.
- Type consistency: route helper names, slugs, and `MatrixExampleRoute` are defined before use.
