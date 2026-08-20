# ARCHITECTURE.md — Architecture Overview

## High-Level Architecture

A **static client-side React single-page application (SPA)**. There is no server, no build-time data fetching, and no runtime API. All content lives in TypeScript modules and static files in `public/`; everything is bundled by Vite into plain HTML/CSS/JS for `dist/`.

```mermaid
flowchart TD
    subgraph Browser
        HTML[index.html<br/>lang=ar dir=rtl default<br/>SEO/OG/JSON-LD]
        APP[App.tsx]
        SP[SiteProvider<br/>lang · theme · t()]
        RTR[BrowserRouter<br/>react-router-dom]
        LAY[RootLayout<br/>bg · Nav · Footer · MobileCTA]
        IO[IntersectionObserver<br/>reveal system]
        HOME[HomePage — 15 sections]
    end

    HTML --> APP
    APP --> SP --> RTR --> LAY
    LAY --> IO
    LAY --> HOME
    HOME --> DATA[data/i18n.ts + journey.ts<br/>bilingual content]
    HOME --> CSS[index.css<br/>design system + themes]
    HOME ---|static img| PUBLIC[public/ assets]
    IO -.adds .in classes.-> CSS
```

## Component Tree

```mermaid
flowchart TD
    Root[ReactDOM.createRoot] --> App
    App --> SP[SiteProvider]
    SP --> RTR[BrowserRouter]
    RTR --> RootLayout
    RootLayout --> Nav
    RootLayout --> MobileCTA
    RootLayout --> Footer
    RootLayout --> Routes
    Routes --> HomePage
    HomePage --> S1[Hero]
    HomePage --> S2[About]
    HomePage --> S3[Journey]
    HomePage --> S4[Education]
    HomePage --> S5[Experience]
    HomePage --> S6[WhatIDo]
    HomePage --> S7[WhyProgramming]
    HomePage --> S8[Philosophy]
    HomePage --> S9[HowITeach]
    HomePage --> S10[WhatLearn]
    HomePage --> S11[Proof]
    HomePage --> S12[TrialCTA]
    HomePage --> S13[Booking]
    HomePage --> S14[FAQ]

    Nav --> useSite
    Footer --> useSite
    MobileCTA --> useSite
    HomePage --> useSite
```

## Module Responsibilities

| Module | Responsibility |
|---|---|
| `src/main.tsx` | Mount React into `#root` under `<React.StrictMode>`. |
| `src/App.tsx` | Wire `SiteProvider` → `BrowserRouter` → `RootLayout` → single `/` route. Commented pattern for adding future pages. |
| `src/context/SiteContext.tsx` | Source of truth for `lang`, `theme`, `t()`. Persists via `localStorage`, syncs attributes on `<html>`. |
| `src/data/i18n.ts` | The translation dictionary (`I18N`), `Lang` and `I18nEntry` types. |
| `src/data/journey.ts` | Ordered journey milestones array (`JOURNEY`), each `{ t, tag, d }` × `{ en, ar }`. |
| `src/layouts/RootLayout.tsx` | Global shell + the page-wide reveal sweep via the shared `useRevealOnScroll` hook. |
| `src/components/Nav.tsx` | Sticky header: scroll shadow, burger menu, lang toggle, theme toggle, CTA. |
| `src/components/Footer.tsx` | Brand/site/connect columns + legal bar. Connect links fetched from `public/contacts.json` via `useJson`. |
| `src/components/MobileCTA.tsx` | Sticky bottom CTA, shown past hero and hidden inside the booking section. |
| `src/components/Lightbox.tsx` | Accessible fullscreen image viewer: Escape/backdrop close, body scroll lock, focus return, enter/exit transitions. |
| `src/components/ExpandableImage.tsx` | Wraps any `<img>` in a zoom button with a "view" affordance; opens the shared `Lightbox`. |
| `src/hooks/useJson.ts` | Typed fetch helper for static `public/*.json` files (null until loaded; graceful failure). Dedupes concurrent fetches per path via a module-level promise cache. |
| `src/hooks/usePrefersReducedMotion.ts` | Shared reactive `prefers-reduced-motion` hook used by every scroll/animation component. |
| `src/hooks/useRevealOnScroll.ts` | The single shared `.in`-trigger engine: accepts a selector (global sweep, used by `RootLayout`) or a ref (per-element, used by the hero portrait). Adds `.in` immediately for above-the-fold elements on mount, then observes the rest with `IntersectionObserver` (15% threshold), or reveals everything instantly under `prefers-reduced-motion`. |
| `src/pages/Home/index.tsx` | Composes the 15 section components in order. |
| `src/pages/Home/*.tsx` | One presentational section each; the interactive ones (`Journey`, `Philosophy`, `Booking`, `FAQ`) own their own hooks/state. |
| `src/index.css` | Entire design system: OKLCH tokens, light/dark themes, RTL handling, reveal/motion classes, responsive rules. |

## Key Data Flows

1. **Translation flow** — every visible string is a key in `I18N`. A component calls `const { t } = useSite()` and renders `t("some_key")`. `t()` looks up the entry and returns `entry[lang]` (fallback: `entry.en`, then the key itself). Changing `lang` re-renders the tree through context.
2. **Journey flow** — `JOURNEY` data is mapped twice in `Journey.tsx`: a sticky stage card reflects the currently-active milestone, and a scroll-linked timeline list drives which one is active via an `IntersectionObserver`-style scroll calculation (closest cell to `45vh`). The progress bar height and active index are updated inside a `requestAnimationFrame` throttle.
3. **Theme/lang persistence flow** — `SiteProvider` reads `localStorage` (`ya-lang`, `ya-theme`) lazily on init; `useEffect`s write them back and update `<html data-theme|lang|dir>`.
4. **Reveal animation flow** — `RootLayout` runs `useRevealOnScroll(REVEAL_SELECTOR)`, an exhaustive list of every `.in`-gated class (`.reveal`, `.reveal-blur`, `.reveal-left`, `.reveal-right`, `.stagger`, `.image-reveal`, `.tech-line`, `.who-thread`, `.phil-stmt`, `.teach-row`, `.trial-box`, `.j-cell`, `.hero-reveal`, `.hero-visual`). The hook adds `.in` immediately to anything above the fold at mount and observes the rest at a 15% threshold. `prefers-reduced-motion` (or missing `IntersectionObserver`) forces everything visible without observing. `Hero` additionally binds the hook to its portrait `<img>` ref so the image is revealed on mount, never gated on a scroll event.
5. **Public-JSON flow** — `useJson(path)` fetches static JSON from `public/` (typed, cached per component). `Footer.tsx` renders the real LinkedIn/GitHub/WhatsApp URLs from `contacts.json`; `Experience.tsx` renders the bilingual graduation-project card from `update-project.json`, falling back to translated copy while loading.
6. **Image viewer flow** — every zoomable photo is rendered by `ExpandableImage` (a button with a view hint). Clicking mounts the shared `Lightbox`, which locks body scroll, traps focus on the close button, and dismisses on Escape, backdrop click, or the close button.

## Request / Page Lifecycle

1. User requests `/`. Server returns `index.html` (already `lang="ar" dir="rtl"`).
2. Browser loads the bundled JS/CSS + Google Fonts.
3. `main.tsx` mounts `<App/>`; `SiteProvider` initializes state from `localStorage` and immediately rewrites `<html lang|dir|data-theme>`.
4. `HomePage` renders all 15 sections.
5. Reveal animation (`useRevealOnScroll`) animates sections in as the user scrolls; Journey and Philosophy sections run their own scroll listeners.
6. On submit of the booking form, Zod validates; on success React flips to the success screen. **Nothing leaves the browser.**

## Dependency Graph

- `react-router-dom` — used only for `BrowserRouter/Routes/Route`; no `Link`/`useNavigate` usage yet (all nav is anchor `#hash` scrolling).
- `zod` — used only in `Booking.tsx`.
- `@vitejs/plugin-react` — build-time only.
- No other runtime dependencies.

## External Dependencies & Integrations

- **Google Fonts** (Sora, Tajawal, JetBrains Mono) loaded via `<link>` in `index.html`.
- **None configured for data**: no analytics (e.g. Google Analytics), no form backend, no WhatsApp/email integration, no CMS. The form is decorative from a business perspective.

## Background Processing / Caching / Authentication

- **Background processing:** none.
- **Caching:** none beyond the browser — all content is bundled and served statically.
- **Authentication/authorization:** none (single public page).

## Error Handling

- `useSite()` throws if used outside `<SiteProvider>` (a developer error guard).
- `localStorage` reads/writes are wrapped in `try/catch` (privacy mode / availability).
- Booking form validation errors surface as a single user-facing message (`form_err`).
- No error boundary component exists.

## Validation

- Zod schema `bookingSchema` in `Booking.tsx` (`safeParse`, `.trim().min(1)` on required fields). Fields use logical HTML `required` too, but the form has `noValidate` so Zod is the actual gate.

## Logging

- No logging system. Comments like `/* noop */` in `SiteContext` swallow expected sandbox errors.

## Deployment / Runtime Architecture

- Build output is fully static (`dist/`). Deployable to any static host (Netlify, Vercel, GitHub Pages, Nginx, etc.). Works unconfigured. No env vars, no server. Any host choice is left to the maintainer — not recorded in the repo.

## Developer Workflow Observations

- Dev loop: edit `src/`, run `pnpm dev`, hot reload via Vite.
- No lint, no format, no test commands exist. `pnpm build` (tsc + vite build) is the only verification gate.