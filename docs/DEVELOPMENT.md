# DEVELOPMENT.md — Development Guide

Everything below was verified to exist in this repository. Only commands that actually exist are documented.

## Prerequisites

- **Node.js** ≥ `20.19.0` (Vite 8 requirement)  
- **pnpm** — the repo's installed `node_modules` was created by `pnpm@11.22.0`

```bash
node --version
pnpm --version
```

## Install Dependencies

```bash
pnpm install
```

> **Package-manager warning:** the repository ships both `pnpm-lock.yaml` (correct, fresh) and `package-lock.json` (stale leftover from an early `npm init`). Install with **pnpm** only. Do not regenerate `package-lock.json`; it is a source of confusion. See DECISIONS.md.

## Configure Environment Variables

**None.** The application reads no environment variables and requires no `.env` file. It runs with zero configuration.

## Run Locally (Development)

```bash
pnpm dev
```

Starts the Vite dev server (default `http://localhost:5173`). Hot reload is enabled.

## Build for Production

```bash
pnpm build
```

Runs `tsc` (type-check) followed by `vite build`. Output goes to `dist/`.

## Preview the Production Build

```bash
pnpm preview
```

Serves the built `dist/` locally so you can verify the production bundle.

## Run Tests

**No test framework or test command exists.** `package.json` scripts are only `dev`, `build`, `preview`. See TESTING.md.

## Run Linting / Formatting

**None configured.** There is no ESLint, Prettier, or equivalent config in the repository. The only static checks are TypeScript's `strict` rules (surfaced during `pnpm build` via `tsc`).

## Database Setup / Migrations / Seeds

**Not applicable.** The project has no database, ORM, migrations, or seed scripts. See DATABASE.md.

## Docker

**Not present.** There are no `Dockerfile`, `docker-compose*`, or container configs. Deployment is plain static hosting.

## shadcn MCP (React Bits browsing)

The project registers the official **shadcn MCP server** so agents can browse React Bits components:

- **Config:** `opencode.json` adds the `shadcn` local server (`npx shadcn@latest mcp`). The `shadcn` CLI is a devDependency.
- **Registries:** `components.json` declares the `@react-bits` registry (`https://reactbits.dev/r/{name}.json`) plus the built-in `@shadcn`.
- **Tools:** `get_project_registries`, `list_items_in_registries`, `search_items_in_registries`, `view_items_in_registries`, `get_item_examples_from_registries`, `get_add_command_for_items`.
- Item names use the registry prefix, e.g. `@react-bits/Aurora-TS-CSS`. Viewing an item returns metadata and dependencies (e.g. Aurora needs `ogl`).
- React Bits components are **reference only** — this repo forbids heavy animation deps (`ogl`, `three`, `gsap`, `motion`). Adapt techniques natively with CSS + `IntersectionObserver`.
- Respawn/reset: `npx shadcn@latest mcp init --client opencode` (registers the server in `opencode.json`); add the registry block to `components.json` if missing.

## Working With Content

There is no CMS. All copy is edited in code:

- **Translations:** edit keys in `src/data/i18n.ts` (add/update `{ en, ar }` entries). Use lowercase `snake_case` keys grouped by section (`nav_*`, `hero_*`, `about_*`, etc.).
- **Journey timeline:** edit the array in `src/data/journey.ts`.
- **FAQ questions/answers:** update keys in `src/pages/Home/FAQ.tsx` (`FAQ_ITEMS`) and add the corresponding `faq_*` entries in `i18n.ts`.
- **Booking form options** (grades, experience levels, time slots): edit the `<select>` option lists in `src/pages/Home/Booking.tsx`, backed by `grade_*`, `exp_*`, `time_*` i18n keys.
- **Footer social links:** edit `public/contacts.json` (LinkedIn `linked-in`, `github`, `whatsapp`). `Footer.tsx` reads it via `useJson`; links fall back to `#` if the file is missing.
- **Graduation project card:** edit `public/update-project.json` (`arabic`/`english` blocks). `Experience.tsx` reads it via `useJson` and falls back to translated copy while loading.

Every new copy string in a component **must** have a corresponding i18n key; the fallback is to render the raw key, which looks broken.

## Common Tasks

### Add a new landing-page section
1. Create `src/pages/Home/YourSection.tsx` following existing section patterns (→ CONVENTIONS.md).
2. Import it and add it to the sequence in `src/pages/Home/index.tsx`.
3. All visible strings must come from `t("...")`; add keys to `src/data/i18n.ts`.
4. Give the section an `id` used by nav/anchor links if needed (`#about`, `#journey`, `#teaching`, `#experience`, `#booking`).

### Add a new route/page
`src/App.tsx` already contains a commented example:
```tsx
<Route path="/about" element={<AboutPage />} />
```
Any new route must still be wrapped by `RootLayout` (children of `RootLayout` receive the `<Routes>`).

### Use photos / assets
Place files in `public/` and reference them with root-absolute paths (`/YASSER-SUIT-PHOTO.jpeg`). Do **not** put used images in `src/assets/` (those are bundled/hashed and currently unused).

## Verification Checklist

1. `pnpm build` passes (this is the only automated check).
2. In the dev server, check both languages (toggle in nav) and both themes.
3. Confirm RTL mirroring in Arabic.
4. Confirm the booking form's success state and the FAQ accordion work.
5. Confirm `prefers-reduced-motion` (OS setting) disables animations.
6. Where an asset is missing/placeholder, keep the existing placeholder — don't fabricate photos or achievements.