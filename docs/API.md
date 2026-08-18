# API.md — API

## Status

**No API.**

This is a static single-page React application. There are:

- No server-side endpoints
- No REST / GraphQL / RPC interfaces
- No `fetch`/`axios`/`XMLHttpRequest` calls anywhere in the source
- No API clients or service layers

## Booking Form Behavior (important)

The only form on the site is the free-trial booking form (`src/pages/Home/Booking.tsx`). It validates input with **Zod** (`bookingSchema.safeParse`) and on success swaps to a success screen. **There is no submission target** — no POST to a server, no email, no WhatsApp, no Google Sheets integration.

From a business perspective the form is currently **non-functional** (leads are not captured). The PRD suggests possible future integrations: Google Sheets, email, a database, or a WhatsApp notification.

## Static Data Endpoints (public/ files)

`public/` files are served verbatim by the static host (they are not consumed by the app):

- `public/contacts.json` — LinkedIn, GitHub, and WhatsApp URLs
- `public/update-project.json` — graduation-project metadata (MLLM-Geo-AI dashboard)

These exist on disk but are referenced by **no code** in `src/`.

## Authentication & Authorization

Not applicable. There is no API, no login, no roles. The site is publicly accessible.