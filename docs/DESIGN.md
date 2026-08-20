# DESIGN.md — Design System Reference

The authoritative reference for the **implemented** visual language of the Yasser Abdullah personal-brand site. This is the file to consult before writing any UI. It documents what actually exists in `src/index.css` and the components — not the intended-but-maybe-different spec in `Design-Contract.md`. Where this file and the code disagree, **the code is the source of truth** (see `DECISIONS.md`).

## Design in One Line

> **"Technology Meets Hope"** — a premium editorial + technical one-pager. A bright, airy, sky-blue light mode ("future/hope/education") and a midnight-blue dark mode ("technology/engineering/depth") that share **one** royal-blue accent family, derived in **OKLCH only**.

Every section flows into the next as one continuous scroll story: soft glows bleed across section boundaries, a signature trajectory line runs from the hero into the body, and photos are presented as technical plates (rails, coordinates, captions) rather than plain rectangles.

---

## Where the Design Lives

- **`src/index.css`** — the entire design system: tokens, chrome, all 15 sections, motion, responsive, RTL, reduced-motion. No Tailwind, no CSS-in-JS, no animation library. **Never hardcode a color outside this file.**
- **`index.html`** — fonts loaded: **Sora** (Latin display), **Tajawal** (Arabic), **JetBrains Mono** (technical accents).
- **`src/components/`** — chrome + reusable primitives (Nav, Footer, MobileCTA, Lightbox, ExpandableImage).
- **`src/pages/Home/*`** — one component per section; every section carries `data-od-id` + an anchor `id`.
- **`src/context/SiteContext.tsx`** — owns `lang` (`ar` default) / `theme`, sets `<html lang|dir|data-theme>`.

---

## Design Tokens

All tokens are CSS custom properties defined in `:root` (`index.css:4`), overridden under `[data-theme="dark"]` (`index.css:39`). Components reference tokens only.

### Color Roles

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | `oklch(97.6% 0.014 245)` airy blue-white | `oklch(15.5% 0.03 264)` midnight | page canvas |
| `--surface` | `oklch(99.6% 0.006 245)` | `oklch(22% 0.045 264)` | cards, inputs |
| `--fg` | `oklch(24% 0.045 262)` deep navy ink | `oklch(95% 0.01 245)` near-white | text |
| `--muted` | `oklch(50% 0.03 262)` | `oklch(70.5% 0.025 250)` | secondary text |
| `--border` | `oklch(90.5% 0.024 248)` | `oklch(31% 0.05 264)` | hairlines, card borders |
| `--accent` | `oklch(56% 0.19 262)` royal blue | `oklch(74% 0.12 243)` electric blue | primary accent, CTAs |
| `--accent-2` | `oklch(70% 0.11 235)` sky blue | `oklch(80% 0.09 235)` | gradient partner of accent |
| `--accent-soft` | `color-mix(accent 12%, transparent)` | `18%` | tinted fills, focus rings |
| `--accent-softer` | `color-mix(accent 6%, transparent)` | `9%` | very light section washes |
| `--fg-soft` | `color-mix(fg 5%, transparent)` | `4%` | placeholder/ghost fills |
| `--accent-ink` | `oklch(99.4% 0.005 245)` white | `oklch(15% 0.04 264)` | text **on** accent |
| `--glow` | `oklch(82% 0.06 235)` | `oklch(52% 0.12 255)` | radial glows, auroras |

Derived tints use `color-mix(in oklch, ...)` — never a separate hex. Both themes must stay in the same blue family (no red/orange/green semantic palette; success/error are implied by text/icon only).

### Fonts

| Token | Stack | Use |
|---|---|---|
| `--font-display` | `'Sora','Tajawal',system-ui,...` | headings, brand, big type |
| `--font-body` | `'Tajawal',system-ui,...` | body copy (Tajawal-first) |
| `--font-mono` | `'JetBrains Mono',ui-monospace,...` | eyebrows, tags, numbers, labels, coordinates |

**Arabic override** (`index.css:91`): in `[lang="ar"]`, `h1/h2/.h2/.phil-stmt` switch to Tajawal-first, `font-weight:800`, `letter-spacing:0`, `line-height:1.28`. `.eyebrow` letter-spacing drops to `0.07em`. Arabic gets the same visual weight as English, never a mirrored afterthought.

### Type Scale

| Class | Spec | Use |
|---|---|---|
| `--fs-hero` | `clamp(42px, 6.4vw, 78px)`, 800, `-.028em`, lh 1.02 | hero H1 |
| `--fs-h2` | `clamp(28px, 3.8vw, 44px)`, 700, `-.02em`, lh 1.09 | section headings (`.h2`) |
| `.h3` | 20px, 700, `-.01em` | card titles |
| `.lead` | 18px, `--muted`, max-width 58ch | section intro paragraphs |
| `.eyebrow` | 12px mono, `.13em` caps, accent, with a 26px rule `::before` | section kickers |
| `.meta` / `.num` | 13px mono / tabular | dates, coordinates, figure labels |
| body | 16.5px, lh 1.62 | default |

Gradient text = `.grad` + `.gradient-text` (accent → accent-2, animated background-position) — used for one emphasis word in the hero H1 and philosophy statement `em`.

### Shape / Space / Motion

| Token | Value |
|---|---|
| `--radius` | 12px (cards, inputs, buttons, toggles) |
| `--radius-lg` | 20px (feature cards, stage card) |
| large-radius exceptions | hero portrait `clamp(20px,3vw,32px)`, portrait rail `clamp(24px,3.4vw,36px)`, trial box `clamp(24px,4vw,40px)` |
| pills | `999px` — tags, chips, small controls only ("avoid excessive pill UI") |
| `--container` | 1180px |
| `--gutter` | `clamp(20px, 4vw, 40px)` |
| `--motion-*` | instant 120ms · fast 180ms · normal 280ms · medium 420ms · slow 650ms · story 900ms |
| `--ease-standard` | `cubic-bezier(.2,.65,.3,1)` (toggles, buttons) |
| `--ease-smooth` | `cubic-bezier(.16,1,.3,1)` (reveals, floats, micro-interactions) |
| `--ease-emphasis` | `cubic-bezier(.22,1,.36,1)` (hero entrances, line draws, big moments) |
| `--ease-soft` | `cubic-bezier(.4,0,.2,1)` (theme/color transitions) |

Section rhythm: `.section{padding-block:clamp(72px,10vw,124px)}`. Sections optionally carry `has-aura` (glow bleeding from above) and `fade` (bottom dissolve into next section) to preserve the continuous-story feel.

---

## Layout & Chrome

### Navigation (`.topnav`)
Sticky glass bar: `--bg` at 86% + `backdrop-filter:blur(14px) saturate(1.45)`, 1px bottom border. On `.scrolled` it tightens (padding 14→10px), raises blur to 18px, adds a soft shadow. Contents: brand (Sora 700, accent dot), center-right link cluster with a **scaleX underline** hover, then `.nav-tools`: theme toggle + lang toggle (`.icon-btn` / `.lang-btn`, 40px, 1px border, radius `--radius`) and the nav CTA button. Mobile (<920px): links hide, `.burger` appears, `.nav-drop` panel slides in under the bar; `<560px` the nav CTA hides.

### Footer (`.pagefoot`)
Top border + muted text. `.foot-grid` 3 columns (brand + two link columns) → 1 column at 920px. Connect links come from `public/contacts.json` via `useJson` (fallback `#`). `.foot-legal` = copyright + utility row, stacks at 560px.

### Mobile CTA (`.mobcta`)
Fixed bottom sticky bar (glass, top border, safe-area padding) that slides up when the booking section is in view; full-width primary button. Hidden affordance on desktop via show-state logic.

### Background System
- `.page-bg` — fixed full-viewport soft radial glows (accent-2 + glow), darkened in dark mode.
- `.bg-grid` — faint accent-tinted 56px grid, radial-masked, hero only.
- `.hero-aurora` + `.aurora-ribbon` (a/b/c) — slowly drifting OKLCH gradient ribbons (pure CSS `@keyframes`, transform-only) that bleed down into About for a continuous sky. In dark mode they dim to `.72` opacity.
- `.who-thread` — a 2px accent thread that carries the hero trajectory down the About section.

---

## Components

### Buttons (`.btn`)
- `.btn` base — inline-flex, gap 9px, `12px 22px`, radius `--radius`, 600 weight, 15px.
- `.btn-primary` — `--accent` fill, `--accent-ink` text, accent-tinted shadow, and a **sheen sweep** (`::after` translating a white gradient across on hover). Hover: darkens accent via color-mix, lifts -2px, brightens glow. Active: scale .985.
- `.btn-secondary` — transparent, border `--border`; hover: accent border + accent text.
- `.btn-ghost` — text only; hover accent.
- `.btn-arrow` / `.btn-down` — adds a CSS-mask arrow glyph; RTL mirrors the direction.
- `.btn-lg` — `15px 28px`, 16px.

### Pills & Tags
- `.pill` — accent-soft bg, accent text, mono 10.5px caps; used for eyebrow badges and the hero pulsing-dot pill.
- `.tag` — outlined mono chips for tech stacks (`--border`, muted).
- `.do-chip`, `.do-spec`, `.phil-chip`, `.jstage-tag`, `.exp-tag`, `.cert-status` — chip variants; hover lifts and tints accent.
- `.hero-coord` — mono coordinate chip floating above the portrait.

### Cards
- `.card` — surface + border + `--radius-lg`, `clamp(22px,3vw,30px)` padding.
- `.glass-card` / `.hoverable` — hover: -4px lift, accent border (42%), soft deep shadow.
- `.project-card` — image card with slow zoom on hover + bottom gradient overlay.
- Section cards: `.jstage-card` (sticky journey stage, glass), `.id-card` (identity trio), `.exp-card` (editorial split media/body), `.learn-card` (top accent rule sweep), `.proof-gap` (mosaic tile), `.do-box` (centered core + rings), `.teach-row` (numbered process row, translateX hover).

### Forms (Booking)
`.input/.select/.textarea` — surface bg, `--border`, radius `--radius`, min-height 50px. Focus: accent border + 3px accent-soft ring, no default outline. `.select` uses a CSS-mask chevron, positioned per RTL. `.book-grid` 2-col (1-col at 920px), `.field.full` spans. Success state (`.book-success.show`) swaps in a check mark with a `successPop` scale-in and centered copy.

### Lightbox & ExpandableImage
`ExpandableImage` wraps any image in a zoom button (`.ximg`) that opens the shared `Lightbox` (`.lb`): fullscreen glass overlay, `object-fit:contain` image (never cropped), 46px round close button (Escape/backdrop also close), scroll lock + focus management. Zoom hint (`.ximg-hint`) fades in on hover (always visible on touch).

---

## Section-by-Section

1. **Hero** (`#top`) — "The Journey Canvas". Two-column editorial: masked-line H1 entrance, portrait as a technical plate (offset `.portrait-rail`, glow, `.hero-coord`, figure `.hero-caption`, `.hero-legend`), signature SVG trajectory line (drawn in, then a looping `.hero-line-comet`), layered scroll parallax, aurora ribbons, student→engineer→instructor arc, primary CTA + "Explore My Story" text link.
2. **About** (`.who`) — editorial two-column; portrait + identity trio cards; accent thread handoff.
3. **Journey** — sticky stage card (`.jstage-card` with number, tag, progress bar) beside a 11-milestone scroll timeline (`.j-cell`, active node pulse, rAF-throttled progress line). Hidden stage on mobile.
4. **Education** — degree row with gradient `.deg-mark` + 2-col certificate grid (`.cert-ph` 16/11) with mono status pills.
5. **Experience** — large `.exp-card` split media/body, big ghost wordmark, role mono label, tech tags.
6. **What I Do** — centered `.do-box`: giant Full-Stack word, `.do-spec` specialization pill, ring of `.do-chip` areas.
7. **Why Programming** — editorial rows with huge display words (THINK/SOLVE/BUILD/CREATE) + muted 17px support copy.
8. **Philosophy** — centered quote section, huge `.phil-stmt` with gradient `em`, scroll-animated SVG line (`phil-line`, dash=1200 in JS + CSS) and `.phil-chip` legend that lights up as the line draws.
9. **How I Teach** — numbered `.teach-row` process (UNDERSTAND → PRACTICE → EXPERIMENT → SOLVE → BUILD), mono action labels, gradient `.teach-line` sweep on reveal.
10. **What Students Learn** — `.learn-card` grid with mono symbol chips.
11. **Proof** — `.proof-grid` 12-col mosaic of 5 photos (varied spans, one slightly rotated), every tile opens Lightbox; "Nothing fabricated" note.
12. **Trial CTA** — brightest moment: `.trial-box` with expanding halo rings + radial glow on reveal, big headline, microcopy.
13. **Booking** — `#booking` form card (2-col grid) with Zod validation, error microcopy, success state.
14. **FAQ** — 780px accordion, hairline rows, rotating chevron, `0fr→1fr` grid animation.
15. **Footer** — see chrome above.

---

## Motion & Reveal System

Driven by the shared `useRevealOnScroll` hook: `RootLayout` sweeps an exhaustive selector and adds `.in` immediately for above-the-fold elements at mount, then observes the rest with a single `IntersectionObserver` (15% threshold). `Hero` also binds the hook to the portrait `<img>` ref so it is revealed on mount. Under `prefers-reduced-motion` every matched element is revealed instantly. Classes:

| Class | Effect |
|---|---|
| `.reveal` (+ `.reveal-left`/`.reveal-right`) | fade + 24px translate |
| `.reveal-blur` | fade + blur(10px)→0 |
| `.stagger > *` | children fade up with 80ms cascade |
| `.image-reveal` | `clip-path` wipe (RTL-mirrored) |
| `.tech-line` | scaleX draw (RTL origin) |
| `.hero-reveal` / `.hero-visual` | animated entrance with delays (covered by the global sweep; above the fold they get `.in` on mount) |
| `.who-thread` | vertical scaleY draw |
| `.hero-h1-mask` | masked line rise |
| `.hero-image-motion` | gentle 7s float |

Rules: transform/opacity/clip-path/filter **only** — never animate layout properties. Prefer `--ease-smooth`/`--ease-emphasis`. Scroll code uses passive listeners + `requestAnimationFrame` throttling + `prefers-reduced-motion` short-circuits (Hero, Journey, Philosophy).

---

## Theme & Language

- **Theme**: `data-theme="light"|"dark"` on `<html>`, persisted `localStorage["ya-theme"]`, default = OS `prefers-color-scheme`. All tokens flip under `[data-theme="dark"]`; components must never hardcode colors.
- **Language**: `lang="ar"|"en"` + `dir="rtl"|"ltr"` on `<html>`, persisted `ya-lang`, default Arabic. Every visible string comes from `i18n.ts` via `t("key")` — never hardcode copy in components.
- **RTL rules**: new CSS must use **logical properties** (`margin-inline`, `inset-inline-start/end`, `border-inline-end`) or explicit `[dir="rtl"]` overrides. Mirrored effects: hero line (`scaleX(-1)`), image-reveal clip, arrow directions, select chevron position, teach-row hover slide, `.hero-arc` gradient.
- **Reduced motion**: final `@media (prefers-reduced-motion:reduce)` block (`index.css:616`) zeroes durations, forces full visibility, kills the comet and decorative loops. Never break this path.

---

## Responsive

- **920px**: hero, about, exp-card, book-grid, foot-grid, grid-3x2, cert-grid → single column; journey stage hides; proof mosaic reflows to 2-col; burger nav appears.
- **560px**: identities → 1-col; hero caption spans width; legend stacks; nav CTA hides; foot-legal stacks; decorative animations pause.

---

## Do's & Don'ts for UI Work

**Do**
- Reference tokens by name (`var(--accent)`, `var(--motion-slow)`, `var(--ease-smooth)`) — never invent hexes.
- Reuse existing classes (`.card`, `.glass-card`, `.btn`, `.pill`, `.tag`, `.reveal`, `.stagger`) before writing new CSS.
- Keep the blue identity: accent → accent-2 gradients, glow tints, accent-soft fills.
- Add every visible string to `i18n.ts` and pull it with `t()`; test both AR/RTL and EN/LTR.
- Add `data-od-id` + anchor `id` on any new section; section-prefix new CSS classes (kebab-case).
- Respect `prefers-reduced-motion` and logical properties.

**Don't**
- Don't hardcode colors, fonts, or copy in components.
- Don't add heavy animation libraries, emojis as icons, neon/cyberpunk styling, or a second theme/i18n/reveal system.
- Don't fabricate achievements, certificates, or testimonials (authenticity is a hard rule).
- Don't let sections feel like hard-bounded blocks — use `has-aura` / `fade` and shared glows to keep the continuous story.
- Don't add pill shapes to large containers or drop shadows onto everything — depth comes from soft glows and restrained shadows.