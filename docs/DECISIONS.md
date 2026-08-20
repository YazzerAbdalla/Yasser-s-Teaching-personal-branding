# DECISIONS.md — Recorded Architectural Decisions

Each entry records a decision discovered in the repository. `Status` is **Accepted** (explicitly chosen and documented in PRD/Design-Contract), **Inferred** (evident from the implementation but no written rationale exists in-repo), or **Unclear** (we cannot tell why).

## Decision: Vite + React SPA instead of the PRD's recommended Next.js stack

### Context
The PRD (§37 "Technical Requirements") recommends Next.js + TypeScript + Tailwind + an animation library (Framer Motion).

### Decision
The implemented project is a **Vite 8 + React 19 + TypeScript** single-page application with **plain CSS** (no Tailwind) and **no animation library** (native CSS + `IntersectionObserver`). The PRD itself notes "The MVP should use the simplest reliable architecture."

### Reason
Not stated in the repository. Most likely the simplest reliable architecture for a static, content-only one-pager. The workload (a single landing page, no SSR/SEO-critical dynamic content, no data) does not require Next.js.

### Consequences
- No server-side rendering; SEO relies on the static `index.html` meta/JSON-LD only. Content sections are not individually crawlable beyond what's in the bundle.
- Tailwind classes from any future work cannot be assumed — styling must use `index.css`.
- Framer Motion's upstream can't be assumed — animations use CSS + observers, which is what the Design-Contract's animation philosophy maps to.

### Status
Accepted (inferred rationale).

## Decision: Bilingual (Arabic-first) site with a custom i18n dictionary via React Context

### Context
The PRD requires full Arabic (RTL) and English (LTR) support, native copy in both, and persisted language preference.

### Decision
A hand-rolled `I18N` dictionary (`src/data/i18n.ts`, `{ en, ar }` per key) consumed through `SiteContext.t()` with `localStorage` persistence and `<html lang|dir>` synchronization. **Default language is Arabic (`"ar"`)**.

### Reason
Matching the PRD's i18n requirements without adopting a library (small key set, no plurals/interpolation needs; both requirements fit in one file).

### Consequences
- Every new string requires a dictionary entry; missing keys render as the raw key.
- Changing language re-renders the whole app via context — cheap at this scale.
- `index.html` is hardcoded to `ar`/`rtl`; there is a potential RTL/AR flash before hydration.

### Status
Accepted.

## Decision: Light/dark theme via OKLCH design tokens and `data-theme` attribute

### Context
Design-Contract requires a single brand identity across light ("hope/education") and dark ("technology/depth") themes.

### Decision
All colors are derived from OKLCH tokens in `:root`, overridden under `[data-theme="dark"]`. No component hardcodes colors. Theme is persisted to `localStorage` (`ya-theme`) and defaults to the OS `prefers-color-scheme`.

### Reason
Consistent brand across modes with minimal, maintainable CSS and good color math.

### Consequences
- Both modes stay visually consistent by construction.
- New components must use only token variables (`var(--…)`) or they will break theming.

### Status
Accepted.

## Decision: Booking form is client-side only with no submission backend

### Context
The PRD describes the booking form + "potential form integration: Google Sheets, Email, Database, WhatsApp notification, simple backend" with "the MVP should use the simplest reliable architecture."

### Decision
The form validates with Zod and, on success, only displays a success screen. **No data is sent anywhere.** No integration was built.

### Reason
Simplest implementation; the form integration point (and any backend) was evidently deferred. The exact chosen integration is unknown and none appears in code.

### Consequences
- Leads are **not** captured — the site currently cannot fulfill its primary KPI (qualified free-trial requests) without adding a submission path.
- This is the most consequential open gap in the project.

### Status
Accepted (MVP simplification), with the security-level caveat that it is business-critical to wire up before real traffic.

## Decision: Authenticity constraint — no fabricated proof

### Context
PRD §43 and Design-Contract §24 explicitly forbid inventing jobs, certifications, testimonials, student results, awards, etc.; placeholders must be used instead.

### Decision
The site shows only supplied photos/certificates; the placeholder "awaiting photo" certification card was removed (certifications without a real image are not shown at all), there are no testimonials, and the Proof footer states "Nothing fabricated."

### Reason
Explicit product content rule.

### Consequences
- Any future change must keep this rule; fabricating content would break the product's stated values and trust proposition.

### Status
Accepted.

## Decision: Scroll-driven storytelling implemented with plain CSS + IntersectionObserver and bespoke rAF scroll logic

### Context
Design-Contract requires a continuous "storytelling" scroll experience (sticky journey timeline, philosophy SVG stroke trace, reveal-on-scroll).

### Decision
`RootLayout` runs the shared `useRevealOnScroll` hook over an exhaustive `.reveal`-family selector (adding `.in` on mount for above-the-fold elements and observing the rest with a single `IntersectionObserver` at a 15% threshold). Journey and Philosophy sections implement their own scroll listeners (Journey with a `requestAnimationFrame` throttle; Philosophy with direct `scroll` handler + `prefers-reduced-motion` guard and SVG `getTotalLength` — note the JS and CSS both use a `1200` dash value).

### Reason
No animation library chosen (see first decision); this achieves the contract's feel with zero dependencies.

### Consequences
- Animation quality depends on hand-rolled scroll math; mirrored dash constants (`1200`) in Philosophy.tsx, its JS, and CSS must stay in sync.
- Performance is consciously managed (passive listeners, rAF throttle, reduced-motion short-circuits).

### Status
Accepted.

## Decision: Package manager is pnpm, but a stale npm lockfile remains

### Context
The installed `node_modules` was produced by `pnpm@11.22.0` (per `node_modules/.modules.yaml`) and `pnpm-lock.yaml` is current. An older `package-lock.json` from the initial (presumably `npm create vite`) scaffolding still exists and its content mismatches (`vite` version range in it reflects old resolution data, and `package.json` name is `"react"`).

### Decision
Development goes through pnpm. The stale `package-lock.json` is unused.

### Reason
Not documented; inference: `pnpm` was adopted after the scaffold, and the npm lockfile was never removed.

### Consequences
- Using `npm install` risks regenerating a wrong lockfile and diverging the tree. Contributors should use `pnpm`.
- The stale lockfile should ideally be deleted (did not delete it during documentation to avoid unrelated changes).

### Status
Inferred.

## Decision: react-router-dom is installed but only a single route is used; navigation is anchor-based

### Context
`package.json` includes `react-router-dom@7`. `App.tsx` uses `BrowserRouter/Routes/Route` for a single `/` route and contains a commented example for future pages. All nav links are `#hash` anchors (`#about`, `#journey`, etc.).

### Decision
Router infra exists for future multi-page expansion; current UX is a one-page scroll with anchors.

### Reason
Inference: future-proofing for additional pages (the PRD envisions future phases) without implementing them.

### Consequences
- Anchor-based in-page navigation won't work if future pages aren't on the same document; those pages will need explicit routing + `navigate`/`Link` handling.
- The hash links never trigger router navigation today (no `ScrollRestoration` issue since it's one page).

### Status
Inferred.

## Decision: CSS is organized as one large `index.css` using OKLCH + color-mix, with a class-based reveal system

### Context
Design-Contract calls for premium visual design with glass cards, glows, gradients, and a strict light/dark relationship.

### Decision
A single ~500-line `index.css` holds the entire design system: tokens, chrome, all 15 sections, motion system, responsive rules, RTL overrides, and reduced-motion overrides.

### Reason
Not documented; consistent with a dependency-light setup.

### Consequences
- CSS is global and section-scoped by class prefixes; class collisions are managed by the prefix convention.
- Very fast pages (41.7 kB CSS, 351.7 kB JS pre-gzip) with no framework overhead.

### Status
Inferred.

## Decision: Unused scaffold/assets and unconsumed public JSON files

### Context
`src/assets/hero.png`, `src/assets/vite.svg`, `src/assets/typescript.svg` are referenced by no code. `public/contacts.json` (real LinkedIn/GitHub/WhatsApp URLs) and `public/update-project.json` (graduation-project metadata incl. a real project description) are also referenced by no code. The Footer's LinkedIn/GitHub/WhatsApp links are `href="#"` placeholders.

### Decision
Left as-is; assets remain in the repo but unused.

### Reason
Unclear — likely scaffolding leftovers and data prepared ahead of a planned wiring step that hasn't happened.

### Consequences
- Dead files bloat the repo (small) and confuse (`contacts.json` looks like it should be wired to the Footer).
- Obvious next step: consume `contacts.json` in `Footer.tsx` (and potentially `update-project.json` in the Experience/Proof sections), then delete dead assets.

### Status
**Superseded.** Both JSON files are now consumed (contacts via `Footer.tsx`, graduation metadata via `Experience.tsx`, both through the `useJson` hook). The `src/assets/*` scaffold leftovers remain unused.

## Decision: Applied the Vercel React best-practices guide across the base code and every branch

### Context
The `vercel-react-best-practices` skill (maintained by Vercel Engineering) was applied to the base code and to every existing branch (`main`, `hero/v1-typewriter-terminal`, `hero/v2-rotating-slogan`, `hero/v3-decrypt-slogan`). The site is a client-only static SPA, so the server-side (`server-*`, `async-*`) and Next.js-specific rules do not apply.

### Decision
Applied these rules:
- **`bundle-preload` / `rendering-resource-hints`** — `<link rel="preload" as="image" fetchpriority="high">` for the LCP hero portrait in `index.html`.
- **`client-swr-dedup` / `js-cache-function-results`** — `useJson` now dedupes concurrent fetches per path via a module-level promise cache and allows retries after failures.
- **`rerender-dependencies`** — `RootLayout`'s `useRevealOnScroll` re-runs only when `prefers-reduced-motion` flips, not on `children` identity.
- **`js-batch-dom-css`** — `Nav` and `MobileCTA` scroll handlers throttled to one `requestAnimationFrame` pass per frame (passive listeners kept).
- **`rendering-hoist-jsx`** — `NAV_LINKS` and the booking form's `INITIAL_FORM` hoisted to module scope (deduped desktop/mobile links and the reset action).
- **`rerender-split-combined-hooks` / `rerender-functional-setstate`** — booking form moved from one spread-update `useState` object to a `useReducer` with a single `field`/`reset` action.
- **`rendering-conditional-render`** — ternaries instead of `&&` for the error note and the lightbox mount.
- **New shared hook `usePrefersReducedMotion`** (`src/hooks/usePrefersReducedMotion.ts`) replaces the duplicated inline `window.matchMedia("(prefers-reduced-motion: reduce)")` checks in Hero, Journey, Philosophy, Lightbox, RootLayout, and all three hero slogan components (Typewriter, RotatingSlogan, DecryptedSlogan). Reduced-motion is now reactive mid-session instead of read-once.

Deliberately **not** applied:
- **`bundle-dynamic-imports`** — the bundle is small (~357 kB JS gzipped to ~108 kB) and `RootLayout`'s `useRevealOnScroll` sweep owns every `.in`-gated element; lazily-mounted sections would not be re-observed and would lose their reveal animation. Skipped to preserve the reveal system.
- **`rendering-content-visibility`** — `content-visibility: auto` applies paint containment, which would clip the aurora ribbons and section glows that intentionally bleed across boundaries (a signature of the design). Skipped.

### Status
Accepted.