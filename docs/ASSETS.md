# ASSETS.md — Media Asset Inventory

Inventory of all bundled/served assets and where they are used. Useful before touching image files or wiring new content.

## Used Assets (`public/` — referenced by the app)

| File | Used in | Purpose |
|---|---|---|
| `public/YASSER-SUIT-PHOTO.jpeg` | `Hero.tsx` (eager, high priority), `Proof.tsx` | Primary hero portrait + proof tile |
| `public/yasser.png` | `About.tsx` (`who-ph`) | About-section portrait |
| `public/NTI-MEAN-Stack.jpeg` | `Education.tsx` (cert 1), `Proof.tsx` | NTI certificate |
| `public/WhatsApp-Image-2023-10-15-at-12.12.23-PM.jpeg` | `Education.tsx` (cert 2) | Full-stack/backend training certificate |
| `public/Refrence-project.webp` | `Experience.tsx` (Freelance), `Proof.tsx` | Survey & offers platform screenshot |
| `public/Grade-project.png` | `Experience.tsx` (graduation card), `Proof.tsx` | Graduation project (MLLM-Geo-AI dashboard) screenshot |
| `public/CN8A5206.jpg` | `Proof.tsx` | Photo "with a tech creator" |

## Unused / Leftover Assets

| File | Notes |
|---|---|
| `public/favicon.svg` | Not referenced in `index.html` (no `<link rel="icon">` exists) nor in `src/`. Browsers will auto-request `/favicon.ico`, not this `.svg` — the site currently has no working favicon. |
| `public/icons.svg` | Not referenced in `src/`. Possibly intended as an SVG sprite. |
| `src/assets/hero.png` | Vite scaffold leftover; not referenced. |
| `src/assets/vite.svg` | Vite scaffold leftover; not referenced. |
| `src/assets/typescript.svg` | Scaffold leftover (from the initial Vite TS template); not referenced. |

## Consumed Public JSON

| File | Consumed by | Purpose |
|---|---|---|
| `public/contacts.json` | `Footer.tsx` (via `useJson`) | Source of truth for LinkedIn / GitHub / WhatsApp links. Previously unused with `href="#"` placeholders. |
| `public/update-project.json` | `Experience.tsx` (via `useJson`) | Bilingual (ar/en) metadata for the graduation project **"MLLM-Geo-AI · Urban AI Dashboard"**. Previously unused. |

## Rules

- Real photos/certificates always live in `public/` and are referenced with root-absolute paths (`/NAME.jpeg`).
- Per PRD content rules: **never fabricate** photos, certificates, or achievements. Where a real asset is missing the UI uses an explicit placeholder or omits the card entirely.
- If an image is no longer referenced, remove it from `public/` when doing a cleanup pass (the ones above are small and were left untouched to avoid unrelated changes).
- All zoomable photos in the UI are wrapped by `ExpandableImage` (`src/components/ExpandableImage.tsx`), which opens the shared `Lightbox`.