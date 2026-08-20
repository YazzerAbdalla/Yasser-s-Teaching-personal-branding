# CONVENTIONS.md — Coding Conventions

This document captures the conventions actually present in the codebase. When adding code, follow these to make it look native to the repo. Where a pattern is inconsistent, that is noted.

## Naming

- **Files:** `PascalCase.tsx` for components (exactly matching the exported component name), lowercase for modules (`i18n.ts`, `journey.ts`, `SiteContext.tsx` (context), `RootLayout.tsx` (layout)).
- **Components:** named functions declared with `export default function ...()` — no arrow-const components.
- **i18n keys:** lowercase `snake_case`, grouped by section with a prefix: `nav_*`, `hero_*`, `about_*`, `journey_*`, `edu_*`, `exp_*`, `do_*`, `why_*`, `phil_*`, `teach_*`, `learn_*`, `proof_*`, `trial_*`, `book_*`, `f_*` (form labels), `ph_*` (placeholders), `grade_*`, `exp_opt*`, `time_opt*`, `form_*`, `success_*`, `faq_*`, `foot_*`, `mob_*`, `view_*` (image viewer/lightbox).
- **CSS classes:** lowercase-kebab, section-prefixed (`.who-grid`, `.jstage-card`, `.exp-card`, `.do-chip`, `.why-word`, `.teach-row`, `.learn-card`, `.proof-gap`, `.trial-box`, `.faq-item`). Shared primitives are unprefixed: `.container`, `.section`, `.card`, `.btn`, `.tag`, `.pill`, `.eyebrow`, `.h2`, `.lead`, `.num`, `.meta`, `.reveal`.
- **State hooks:** descriptive (`menuOpen`, `activeStep`, `cardSwap`, `submitted`, `openIndex`).

## File Header

Every source file starts with a JSDoc block comment describing responsibility:

```ts
/**
 * @fileoverview <component/section name> — <what it does in one line>.
 */
```

Small one-lines in sections like `/** Hero component. */` are common as a second comment before the component.

## Folder / Module Structure

- `src/components/` — shared chrome components (Nav, Footer, MobileCTA) + reusable primitives (Lightbox, ExpandableImage).
- `src/hooks/` — small shared hooks (`useJson`, the typed fetch helper for static `public/*.json`; `usePrefersReducedMotion`, the shared reduced-motion guard; `useRevealOnScroll`, the shared `.in`-trigger engine for the reveal system).
- `src/pages/Home/` — one file per landing section + `index.tsx` that composes them.
- `src/context/` — global context (one file, exports provider + hook).
- `src/layouts/` — page shells.
- `src/data/` — typed data + i18n dictionary.
- Assets: real photos/static files go in `public/` (root-absolute `/path.jpg`); `src/assets/` is currently unused.

## Component Pattern

```tsx
import { useSite } from "../../context/SiteContext";

/** <Name> component. */
export default function Name() {
  const { t } = useSite();
  return (
    <section className="section" data-od-id="name" id="name">
      {/* ... */}
    </section>
  );
}
```

- Sections get `data-od-id` and an `id` used for anchor navigation.
- **All visible strings** come from `t("i18n_key")` — hardcoded visible text only appears outside the tree (e.g., `<span className="org">XTIP</span>`, dates, tech tag names).
- Inline `style={{...}}` is used occasionally for one-off spacing — acceptable, not the norm.

## Data Patterns

Bilingual data objects use `Record<Lang, string>`:

```ts
export interface JourneyStep {
  t: Record<Lang, string>;
  tag: Record<Lang, string>;
  d: Record<Lang, string>;
}
```

i18n entries: `{ en: "...", ar: "..." }`. The `t()` helper returns `entry[lang] ?? entry.en ?? key`.

Static content lists are declared as module-level `const` arrays typed with local interfaces (see `FAQ_ITEMS` in FAQ.tsx).

## State & Side Effects

- Hooks are imported by name from `"react"` (`useState, useEffect, useRef, useCallback, useContext, createContext`). No default React import except in `main.tsx`.
- Global state goes in `SiteContext` via `createContext` + exported `useSite()` hook that **throws** if used outside the provider.
- Scroll-driven logic uses `window.addEventListener("scroll", fn, { passive: true })` and (in Journey.tsx) a `requestAnimationFrame` throttle with a `ticking` flag.
- Clean up all event listeners in `useEffect` return functions and disconnect observers.
- Always guard against `prefers-reduced-motion` and legacy browsers (`if (!("IntersectionObserver" in window))`).

## Styling Conventions (index.css)

- **Design tokens only,** all colors derived in **OKLCH**: `--bg`, `--surface`, `--fg`, `--muted`, `--border`, `--accent`, `--accent-2`, `--accent-soft`, `--glow`, plus fonts, typography scale, container width, radii, motion durations, and easing curves. See the `:root` block.
- Dark mode overrides tokens under `[data-theme="dark"]` — components never hardcode colors.
- Motion: use the motion vars (`--motion-fast/normal/medium/slow`) and easing vars (`--ease-standard/smooth/emphasis/soft`).
- RTL: the rule-writing style is `inset-inline-start/end`, `margin-inline`, `[dir="rtl"]` override blocks. Avoid hardcoded `left/right` in new code.
- Reduced motion: final `@media (prefers-reduced-motion: reduce)` block forces instant transitions and full visibility.
- Responsive: mobile-first grid layouts; breakpoints at `920px` and `560px`, collapsing numbered lists and grids to single-column.
- Animations are driven by an `.in` class added by the shared `useRevealOnScroll` hook (`.reveal`, `.reveal-blur`, `.reveal-left`, `.reveal-right`, `.image-reveal`, `.stagger`, `.tech-line`, `.hero-reveal`, `.hero-visual`, `.who-thread`, `.phil-stmt`, `.teach-row`, `.trial-box`, `.j-cell`).

## Validation

Zod is used for the booking form via `safeParse`; required fields are `.trim().min(1)`. The `<form ... noValidate>` disables native validation so Zod is the gate, with errors rendered from the shared `form_err` i18n key.

## Error Handling

- `try/catch` around `localStorage` access with `/* noop */` (or `catch { return ... }`).
- `useSite()` throws a descriptive error as a developer-guard.
- No error boundaries, no try/catch around app logic beyond the above.

## Import Conventions

- Relative imports without file extensions (`from "./Hero"`).
- Type-only imports use `type` (e.g., `import { type ReactNode } from "react"`, `import type { Lang } from "./i18n"`).
- All imports at top of the file; the JSDoc header precedes them.

## Git Conventions

- No git history exists yet (repository has no `.git`). `.gitignore` already excludes `node_modules`, `dist`, logs (`*.log`), and editor dirs.
- There are **no** conventional-commit or branch conventions to follow yet; nothing is recorded.

## Documented Inconsistencies

1. **Package manager:** `pnpm-lock.yaml` is the real lockfile, but a stale `package-lock.json` also exists and `package.json`'s name is still the Vite default `"react"`.
2. **Routing vs. anchors:** react-router-dom is set up (`BrowserRouter/Routes/Route`) but all in-page navigation uses raw `#hash` anchors, and `Link`/`useNavigate` are unused.
3. **Form option values vs. labels:** `<select>` options store untranslated English values (`value="2nd year — secondary"`) while displaying translated labels — switching language changes labels but keeps English values in state. There is no backend, so this is currently harmless.
4. **Nav links vs. sections:** nav links to `#about`, `#journey`, `#teaching`, `#experience`, and `#booking`; some sections also have ids (`#education`, `#learn`, `#proof`, etc.) that are not in the nav.
5. **Hardcoded vs. translated text:** some content (org names like `XTIP`, `3Pearl`, dates, technology tags, `© 2026`) is hardcoded in components while surrounding prose is translated.