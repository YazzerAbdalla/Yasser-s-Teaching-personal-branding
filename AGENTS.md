# AGENTS.md — Guidance for AI Agents Working in This Repository

Rules for safe, consistent work in this repo. Read `docs/PROJECT.md` first; the rest of the `docs/` set covers details.

## Project in One Line

A static Vite + React 19 + TypeScript bilingual (AR/EN, RTL/LTR) one-page personal-brand site for an Egyptian programming & AI instructor, built to capture free-trial leads through a booking form.

## Documentation

The `docs/` folder is the source of truth for context (kept accurate to the code):

- `PROJECT.md` — orientation, structure, status, commands
- `ARCHITECTURE.md` — component tree, data flows, lifecycle
- `DESIGN.md` — the implemented design system (tokens, typography, components, sections, motion) — **must-read before any UI task**
- `CONVENTIONS.md` — coding/style conventions (must-read before editing)
- `DEVELOPMENT.md` — verified local commands and common tasks
- `DATABASE.md`, `API.md`, `TESTING.md` — all currently "none" (read them before assuming otherwise)
- `DECISIONS.md` — recorded decisions and their statuses
- `ASSETS.md` — media inventory incl. unused files

## Before Making Changes

1. Read the relevant documentation (at minimum `docs/PROJECT.md` and `docs/CONVENTIONS.md`).
2. **Before any UI task, read `docs/DESIGN.md`** — it is the global reference for the implemented design system; match its tokens and patterns.
3. Inspect the existing implementation — match its patterns rather than introducing new ones.
4. Understand dependencies and side effects (e.g., every visible string flows through `t()`; changing `SiteContext` affects the whole app; adding an i18n key but no component rule, or a component string but no key, breaks copy).
5. Follow existing project conventions (see below).
6. Avoid unnecessary refactoring. Do not "modernize" what works.

## Golden Rules of This Project

- **Authenticity is a hard product rule (from the PRD):** never invent jobs, certifications, testimonials, student results, companies, awards, or achievements. Always use placeholders for missing proof. Never generate fake certificates or photos.
- **Match every task with `docs/DESIGN.md`:** read it before writing any UI and follow its tokens, component vocabulary, section patterns, and motion rules.
- **Every visible string must come from `i18n.ts`** via `t("key")`. Keep text bilingual (`{ en, ar }`). Default language is Arabic; the site must remain RTL-correct.
- **Use only OKLCH design tokens** from `index.css` (`var(--...)`). Do not hardcode colors. New CSS must respect `[data-theme="dark"]`, `[dir="rtl"]` (use logical properties), and `prefers-reduced-motion`.
- **Package manager is pnpm.** Never regenerate or trust `package-lock.json`. Run `pnpm` commands, not `npm`.

## While Implementing

- Prefer minimal changes and reuse existing abstractions (`SiteContext`, i18n dictionary, `RootLayout` reveal system, existing CSS classes).
- Do not introduce dependencies without justification (the site deliberately has zero runtime-heavy deps).
- Do not duplicate existing functionality (e.g., don't add another translation mechanism, another theme system, or a second observer).
- Preserve architectural boundaries: content stays in `src/data` / i18n, presentation in section components, global chrome in `src/components` + `RootLayout`, global style in `index.css`.
- Keep business logic in the appropriate layer (e.g., form validation stays in `Booking.tsx` with Zod; rules for what content may appear follow the PRD).
- Add or update tests **when a test framework exists** — it does not yet. Until then, the verification gate is `pnpm build`.
- Do not modify unrelated code.

## Before Finishing

1. Run `pnpm build` — it is the only automated check (strict `tsc` + Vite build). Fix any type errors.
2. Manually sanity-check in `pnpm dev`: both languages (AR/EN), both themes, RTL layout, the booking form success state, and the FAQ accordion.
3. Verify the change against the requested behavior; check you didn't break the reduced-motion path.
4. Update `docs/` when architecture or behavior changes (a new section, a new key group, a wiring of `contacts.json`, etc.).
5. Do not commit unless explicitly asked (the repo has no `.git` yet).

## Unsafe / High-Risk Areas (verify twice)

- Wiring the booking form to any external integration — this is currently intentionally client-side-only.
- Changing `src/context/SiteContext.tsx` — persists to `localStorage` (`ya-lang`, `ya-theme`) and mutates `<html lang|dir|data-theme>`.
- Touching `public/contacts.json` or `public/update-project.json` — not yet consumed by any code; wiring them in is a likely future task.
- Any scroll/animation code (`Journey.tsx`, `Philosophy.tsx`, `RootLayout.tsx`) — these are timing-sensitive and must keep `prefers-reduced-motion` handling.