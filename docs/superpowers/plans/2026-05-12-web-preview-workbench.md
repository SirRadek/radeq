# Web Preview Workbench Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rework the `#matrix` examples into a concrete web preview workbench with audit, improvement, importance, and maintenance context.

**Architecture:** Extend `MatrixPreset` with structured preview and lifecycle copy, render that data in `StyleMatrixSimulator`, and style it with the existing v2 CSS system. Keep the current selector and style-chip behavior so existing route structure and tests stay focused.

**Tech Stack:** Astro, React, TypeScript, CSS, Playwright.

---

### Task 1: Lock The Expected UI With E2E

**Files:**
- Modify: `tests/smoke.spec.ts`

- [ ] Add expectations in `homepage core flow works` that `#matrix` contains `.matrix-browser`, `[data-preview-screen]`, the four lifecycle headings, and real UI labels such as `Lead formulář`.
- [ ] Update the admin-dashboard interaction expectation to check the new preview screen and `SLA fronta`.
- [ ] Run `npm run test:e2e -- --grep "homepage core flow works"` and verify it fails because `.matrix-browser` and lifecycle headings are missing.

### Task 2: Extend Matrix Data

**Files:**
- Modify: `src/data/styleMatrix.ts`

- [ ] Add typed `preview` and `lifecycle` fields to `MatrixPreset`.
- [ ] Provide localized CS/EN copy for each module: browser URL, UI labels, audit points, improvement points, importance, and maintenance follow-up.
- [ ] Keep epoch styling data unchanged.

### Task 3: Render The Workbench

**Files:**
- Modify: `src/components/StyleMatrixSimulator.tsx`

- [ ] Replace the abstract `PreviewMockup` spans with semantic preview modules for content, landing page, dashboard, and offer views.
- [ ] Render a browser bar with the preview URL and selected style name.
- [ ] Render the four lifecycle panels from data below or beside the preview.
- [ ] Preserve `data-module`, `data-style`, and hydration attributes used by tests and motion code.

### Task 4: Style And Verify

**Files:**
- Modify: `src/styles/global.css`

- [ ] Convert `.matrix-preview` into a large browser/workbench layout.
- [ ] Add responsive rules for preview screen, lifecycle grid, and compact mobile stacking.
- [ ] Run `npm run test:e2e -- --grep "homepage core flow works"` and verify it passes.
- [ ] Run `npm run test`, `npm run typecheck`, `npm run test:e2e`, and `npm run build`.
