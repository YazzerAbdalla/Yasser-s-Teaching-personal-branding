# PROJECT.md — Yasser Abdullah Personal Brand Website

Primary orientation document for anyone (human or AI agent) working in this repository.

## Purpose

A premium **personal-brand website** for **Yasser Abdullah** — a Computer Science graduate, Backend Software Engineer, and Programming & AI instructor for high-school students (primarily the Egyptian secondary track).

The site is a single-page marketing/lead-generation experience, not a tutoring marketplace or LMS. The core business goal is to turn visitors (from Facebook, Instagram, WhatsApp) into qualified **free-trial lesson** leads via a booking form.

Tagline: **"Build the skills that build your future."**
Teaching philosophy: **"Don't just learn code. Learn to think."**

## Main Technologies

| Concern | Technology | Notes |
|---|---|---|
| Build tool | **Vite 8** (`@vitejs/plugin-react`) | EVM-free, rolldown-based bundling |
| UI library | **React 19** | functional components, hooks only |
| Language | **TypeScript ~6.0** | `strict` mode enabled |
| Routing | **react-router-dom 7** | currently only one route (`/`) |
| Forms | **Zod 4** | booking form validation only |
| Styling | **Plain CSS** (`src/index.css`) | no Tailwind, no CSS-in-JS; design tokens in OKLCH |
| i18n | Custom dictionary + React Context | `src/data/i18n.ts` + `src/context/SiteContext.tsx` |
| Animations | Native CSS + `IntersectionObserver` | no animation library |
| Fonts | Google Fonts (Sora, Tajawal, JetBrains Mono) | loaded in `index.html` |
| Package manager | **pnpm** | see lock-file situation below |

## Runtime Requirements

- **Node.js** version compatible with Vite 8 (Vite 8 requires Node `^20.19.0 || >=22.12.0`).
- **pnpm** (the installed `node_modules` was produced by `pnpm@11.22.0`).
- No backend, no database, no external API required to run. Static site only.

## Repository Structure

```text
.
├── index.html                 # HTML shell — SEO/OG/JSON-LD meta, fonts, RTL/ltr default
├── package.json               # scripts + dependencies
├── pnpm-lock.yaml             # real package lock (pnpm)
├── package-lock.json          # STALE npm lock — legacy artifact, mismatched
├── tsconfig.json              # TS strict, bundler resolution, noEmit
├── vite.config.ts             # minimal Vite + React plugin config
├── components.json            # shadcn MCP config — @react-bits registry for browsing (reference only)
├── .gitignore                 # ignores node_modules, dist, logs, editor files
├── public/                    # static assets served at site root
│   ├── *.jpeg/.jpg/.png/.webp # photos, certificates, project screenshots
│   ├── favicon.svg, icons.svg
│   ├── contacts.json          # LinkedIn / GitHub / WhatsApp URLs — consumed by Footer.tsx
│   └── update-project.json    # Graduation-project metadata — consumed by Experience.tsx
├── src/
│   ├── main.tsx               # React entry point (StrictMode)
│   ├── App.tsx                # SiteProvider > BrowserRouter > RootLayout > Routes
│   ├── index.css              # the entire design system + theming
│   ├── vite-env.d.ts
│   ├── context/SiteContext.tsx# lang/theme state + t() translation helper
│   ├── hooks/useJson.ts       # tiny typed fetch helper for static public/*.json
│   ├── hooks/useRevealOnScroll.ts # shared .in-class reveal trigger (IO + on-mount) 
│   ├── hooks/usePrefersReducedMotion.ts # reactive prefers-reduced-motion guard
│   ├── data/
│   │   ├── i18n.ts            # 195-key EN/AR translation dictionary
│   │   └── journey.ts         # 11 milestone journey timeline (bilingual)
│   ├── layouts/RootLayout.tsx # global shell + reveal sweep via useRevealOnScroll
│   ├── components/
│   │   ├── Nav.tsx            # sticky nav: scrolled state, burger, theme/lang toggles
│   │   ├── Footer.tsx         # brand, site links, connect links (from contacts.json), legal bar
│   │   ├── MobileCTA.tsx      # sticky bottom CTA on mobile
│   │   ├── Lightbox.tsx       # accessible fullscreen image viewer (Escape/backdrop close)
│   │   └── ExpandableImage.tsx# image in a zoom button that opens the Lightbox
│   ├── pages/Home/            # HomePage = 15 stacked section components
│   └── assets/                # hero.png, vite.svg, typescript.svg — ALL UNUSED
└── docs/
    ├── Product-Requirements-Document-_PRD_.md   # product vision (source of truth for intent)
    ├── Design-Contract.md                       # visual/UX contract
    └── (this documentation set)
```

## Major Modules

1. **SiteContext** (`src/context/SiteContext.tsx`) — the only global state. Exposes `lang` (default `"ar"`), `theme` (light/dark), `toggleLang()`, `toggleTheme()`, and `t(key)`. Persists to `localStorage` (`ya-lang`, `ya-theme`) and applies `lang`, `dir`, `data-theme` attributes to `<html>`.
2. **i18n dictionary** (`src/data/i18n.ts`) — every copy string as `{ en, ar }`. Used via `t()`.
3. **RootLayout** — page shell; runs the reveal sweep via the shared `useRevealOnScroll` hook over an exhaustive selector (`.reveal`, `.reveal-blur`, `.reveal-left`, `.reveal-right`, `.stagger`, `.image-reveal`, `.tech-line`, `.who-thread`, `.phil-stmt`, `.teach-row`, `.trial-box`, `.j-cell`, `.hero-reveal`, `.hero-visual`). Adds `.in` on mount for above-the-fold elements, observes the rest with `IntersectionObserver`, and reveals everything instantly under `prefers-reduced-motion`.
4. **Home sections** (`src/pages/Home/*`) — 15 section components composed in `Home/index.tsx` (Hero, About, Journey, Education, Experience, WhatIDo, WhyProgramming, Philosophy, HowITeach, WhatLearn, Proof, TrialCTA, Booking, FAQ).
5. **Booking form** (`src/pages/Home/Booking.tsx`) — Zod-validated lead form. **Success state only — nothing is submitted anywhere.**

## Important Commands

| Command | What it does |
|---|---|
| `pnpm install` | install dependencies |
| `pnpm dev` | start Vite dev server |
| `pnpm build` | type-check (`tsc --noEmit`) then production build to `dist/` |
| `pnpm preview` | serve the production build locally |

Note: `npm run dev/build/preview` also work but the repo is pnpm-managed.

## Development Prerequisites

- Node.js ≥ 20.19 (per Vite 8 requirement)
- pnpm
- No environment variables are used anywhere. The app runs with zero configuration.

## Current Implementation Status

**Implemented (fully working, `pnpm build` passes):**
- All 15 landing-page sections with bilingual (AR/EN) content
- Language switching (AR default / EN) with RTL/LTR handling, persisted
- Light/dark theme switching, persisted, defaults to OS preference
- Sticky nav with mobile burger menu, sticky mobile CTA
- Scroll-driven Journey timeline with sticky stage card
- Philosophy scroll-animated SVG line + chips
- Reveal/blur/parallax animation system with `prefers-reduced-motion` support
- Zod-validated booking form with success screen
- FAQ accordion
- Responsive design (920px / 560px breakpoints)

**Implemented but incomplete / placeholders:**
- **Booking form is client-side only** — on valid submit it just shows the success screen. No backend endpoint, no WhatsApp/email/Sheets integration, no data persistence.
- **Arabic page `<title>` not implemented** (English title in `index.html` is used for both).

**Recently wired (was previously unimplemented):**
- **Footer "Connect" links now come from `public/contacts.json`** — LinkedIn, GitHub, and WhatsApp URLs are fetched and rendered (previously `href="#"` placeholders). Falls back to `#`/`#booking` if the JSON is missing.
- **Graduation project card now consumes `public/update-project.json`** — `Experience.tsx` shows the bilingual MLLM-Geo-AI description and technologies from the JSON (previously the file was unused).
- **Reusable lightbox** — `ExpandableImage` + `Lightbox` give every portfolio/certificate photo a zoom-to-fullscreen view with Escape/backdrop close, scroll lock, and focus management.

**Not implemented at all:**
- Analytics
- Testimonials (correctly omitted — none fabricated)
- SEO/Arabic title variants
- Any of the Phase 2/3 roadmap (booking calendar, payments, dashboards)

## Important Project-Specific Notes

- **Authenticity rule (hard constraint from PRD):** never invent jobs, certifications, testimonials, student results, companies, awards, or achievements. Missing proof items are shown as placeholders.
- `index.html` hardcodes `lang="ar" dir="rtl"`; `SiteContext` overrides these on mount based on saved preference. The build output can briefly flash RTL/AR before mount.
- The installed `node_modules` came from **pnpm**; a stale `package-lock.json` (from an earlier npm init) coexists — do not trust it, and ideally delete it (see DECISIONS.md).
- `src/assets/` files (`hero.png`, `vite.svg`, `typescript.svg`) are unused leftovers from the Vite scaffold.
- Existing design/spec docs (`docs/*.md`) reflect the **intended** product. Where they conflict with code, the implemented code is the source of truth; deviations are documented in DECISIONS.md.