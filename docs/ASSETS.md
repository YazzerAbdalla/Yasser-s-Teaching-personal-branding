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
| `public/Grade-project.png` | `Experience.tsx` (dashboard), `Proof.tsx` | Client's requests / graduation project screenshot |
| `public/CN8A5206.jpg` | `Proof.tsx` | Photo "with a tech creator" |

## Unused / Leftover Assets

| File | Notes |
|---|---|
| `public/contacts.json` | **Not consumed by code.** Real LinkedIn (`/in/yasserabdullahsaaid`), GitHub (`/YazzerAbdalla`), WhatsApp (`+201115782802`) URLs. The Footer's LinkedIn/GitHub/WhatsApp links are still `href="#"`. |
| `public/update-project.json` | **Not consumed by code.** Bilingual metadata for the graduation project **"MLLM-Geo-AI · Urban AI Dashboard"** (React / FastAPI / PyTorch / PostgreSQL / Redis / Docker). The matching screenshot `Grade-project.png` is shown, but this description is not. |
| `public/favicon.svg` | Not referenced in `index.html` (no `<link rel="icon">` exists) nor in `src/`. Browsers will auto-request `/favicon.ico`, not this `.svg` — the site currently has no working favicon. |
| `public/icons.svg` | Not referenced in `src/`. Possibly intended as an SVG sprite. |
| `src/assets/hero.png` | Vite scaffold leftover; not referenced. |
| `src/assets/vite.svg` | Vite scaffold leftover; not referenced. |
| `src/assets/typescript.svg` | Scaffold leftover (from the initial Vite TS template); not referenced. |

## Rules

- Real photos/certificates always live in `public/` and are referenced with root-absolute paths (`/NAME.jpeg`).
- Per PRD content rules: **never fabricate** photos, certificates, or achievements. Where a real asset is missing the UI already uses explicit placeholders (e.g., `[ TECHNICAL COURSES ]`).
- If an image is no longer referenced, remove it from `public/` when doing a cleanup pass (the ones above are small and were left untouched to avoid unrelated changes).