# DATABASE.md — Database

## Status

**No database.**

This project is a fully static client-side application. It contains:

- No database engine or connection
- No ORM / query layer (no Prisma, TypeORM, Mongoose, etc.)
- No entities, models, migrations, or seed scripts
- No data persistence of any kind

## The Only "Data" in the Project

- **In-memory application data** lives in TypeScript modules:
  - `src/data/i18n.ts` — translation dictionary (static, typed)
  - `src/data/journey.ts` — journey timeline array (static, typed)
- **Client-side persistence:** `SiteContext` writes language and theme to the browser `localStorage` under the keys `ya-lang` and `ya-theme`. This is browser-only state, not a database.

## Booking Form Data

The booking form (`src/pages/Home/Booking.tsx`) collects student name, parent name, phone, grade, experience, preferred time, and message. On valid submission it only switches the UI to a success screen — **the data is neither stored nor transmitted anywhere.**

## Implications

If a future phase introduces lead capture, a backend and/or database would need to be added from scratch. The PRD's Phase 2/3 roadmap (booking calendar, payments, dashboards, learning analytics) all imply persistent storage — none exists today.