# Portfolio — Plan & Design Brief

> Working title: **Swiss Ink** — a Swiss-grid editorial portfolio printed in espresso ink on warm cream paper, with sand panels and caramel + sage accents.
>
> Stack: Vite 8 · React 19 · TypeScript 6 · Tailwind CSS v4 · single page · deployed on Vercel/Netlify.

## Locked decisions

| Decision | Choice |
|---|---|
| **Next step** | Plan only for now — no code changes until you say go |
| **Scope** | **Single page only** — one long editorial page; projects open as inline expanding panels (deep-linkable by hash), no router |
| **Theme** | **Light, warm paper** — your custom palette, 60/30/10 (replaces the earlier dark "Ink" idea) |
| **Palette** | Cream `#F5ECE0` bg · Sand `#E3D2BC` cards/dividers · Espresso `#4A2C1D` headings/nav/buttons · Caramel `#B9794A` hover/icons/large accents · Sage `#8A9A74` tags/badges/highlights · Charcoal `#2B2420` body text |
| **Cursor** | **Keep shahimim.com's custom cursor** — native cursor hidden on fine pointers, replaced by a 14px square that grows and shows a typing label on hover; reverts to the native I-beam over selectable text. Full spec in §3.5 |
| **Accent** | **Resolved by the cursor:** vermilion lives *only* in the cursor square (`#D63A18` — a hair deeper than `#FF4D1C` so it clears 3:1 on both Cream and Sand). Everything else follows the palette: Sage = 10% tags/highlights, Caramel = large accents/hover |

---

## 0. Where the project stands today

- `C:\Users\revoj\my-portfol` is a fresh **Vite + React + TypeScript** scaffold (demo counter page only).
- **Tailwind is not installed yet.** No fonts, no content files, no router (and none needed for a single page).
- Not a git repo yet → run `git init` before the first real change.

---

## 1. The two references, decoded

Both Wall of Portfolios links embed the live sites in an iframe. The real sites are **[cherryhu.com](https://www.cherryhu.com/)** and **[shahimim.com](https://www.shahimim.com/)**. Values below were pulled from their computed styles, not guessed.

### Cherry Hu — "personal, playful, dark-space"

| | |
|---|---|
| **Palette** | Ink navy `#00091A`; white `#F2F2F2` at tiers: 100% primary, 60% secondary, 50% meta, 31% inactive |
| **Type** | *Switzer* for everything at 13–18px; *PP Neue Montreal* for 12.5px nav labels; *Instrument Serif* (and other serifs) as accent; mono (Fragment/Sometype) for data; a **handwritten** face for annotations |
| **Structure** | Minimal fixed nav (`Projects / Playground / Writings / About me`) → video + starfield hero → project list with company + ship date (TikTok, Lemon8, Seam, Grumble) → playground grid → writings list → social links |
| **Voice** | "Product designer who *designs* and builds." First person, warm, a little cheeky |
| **Steal this** | Personality on a calm canvas · italic serif accent word in the hero · 2–3 handwritten margin notes · project rows with company + status meta · a "Playground" for experiments · strict opacity tiers for hierarchy |

### Shahriyar Mohammadi — "editorial, quiet, senior"

| | |
|---|---|
| **Palette** | Warm charcoal `#121212`; warm cream text `#F1EEE9`; pure white only for top-level headings |
| **Type** | *Plus Jakarta Sans*; micro headings 13px / 500 / −0.01em; mono fonts loaded for accents |
| **Structure** | Nav **is** the contact list (Deel, Pretzel.design, email, LinkedIn, Instagram, Substack) → statement hero → case studies titled as ideas: *The engagement paradox*, *Geist*, *Is the design we practice worth saving?* |
| **Voice** | Confident, essayistic, no decoration |
| **Steal this** | Cream-on-dark warmth (inverted to our warm paper) · case-study titles written as **statements**, not "Project X" · nav doubling as contact · restraint and whitespace · writing as proof of thinking |

### Swiss Modernism 2.0 — the rules layer

International Typographic Style, revived:

- **Grid first.** 12 columns, visible hairlines, flush-left / ragged-right, everything aligns to something.
- **Extreme type contrast.** Huge neo-grotesque display (tracking −0.03 to −0.04em) against tiny uppercase mono labels with wide tracking.
- **One signal colour** on a neutral field. Colour is functional, never decorative.
- **Numbers & metadata as design.** `01 — WORK`, `2024`, `ROLE / DESIGN, BUILD` in mono.
- **No shadows, no rounded corners** (radius 0), no decorative gradients. Images are hard-edged grid blocks.
- **Asymmetry + whitespace.** Content hugs the left edge; the right half can be deliberately empty.
- **2.0 additions:** scroll reveals, kinetic marquee strips, hover image previews, a dot/grid texture, inverting panels — motion as punctuation, not a show.

---

## 2. The concept: "Swiss Ink"

**One sentence:** a Swiss-grid editorial page printed in espresso ink on warm cream paper — sand panels and hairlines carry the structure, caramel handles interaction, sage handles labels and small highlights, and a few hand-made notes keep it human.

**Ratio:** 70% Swiss structure + 20% Shahriyar's calm editorial tone + 10% Cherry's playfulness.

**How they combine (the rules that keep it from becoming a mess):**

| Layer | Source | Concrete expression |
|---|---|---|
| Skeleton | Swiss | 12-col grid, espresso/sand hairlines, numbered sections, sharp edges, mono labels, one accent logic |
| Tone | Shahriyar + your palette | Cream paper + espresso ink, statement headlines, projects as ideas, quiet spacing |
| Soul | Cherry | *Instrument Serif italic* for one big word in the hero, 2–3 handwritten margin notes with hand-drawn arrows, a faint espresso **dot field** in the hero (a paper-printed cousin of her starfield), a "Playground" strip, hover previews on work rows |
| Signature interaction | Shahriyar | The **square cursor** (adapted to Swiss Ink in §3.5): a 14px vermilion square that grows on interactive elements and types out a label beside it — the one place vermilion appears |

**Playfulness budget:** 4 moments max (hero accent word, handwritten notes, playground grid, the cursor). Everything else stays disciplined. When in doubt, remove decoration and fix the spacing instead.

**Light, not dark:** the references are dark, but your palette asks for a cream paper canvas. That inversion is a feature: warm cream + espresso ink reads more "printed Swiss poster" and more personal than the sea of dark developer portfolios. Cherry's starfield becomes a quiet dot grid; Shahriyar's cream-on-charcoal becomes espresso-on-cream.

---

## 3. Design system

### 3.1 Colour — warm paper, 60 / 30 / 10

| Token | Value | Share | Use |
|---|---|---|---|
| `cream` | `#F5ECE0` | **60%** | Page background, most open space |
| `sand` | `#E3D2BC` | **30%** | Cards, project panels, marquee strip, hairlines/dividers, hover row fill |
| `espresso` | `#4A2C1D` | **30%** | Headings, nav, primary buttons, strong rules, footer |
| `caramel` | `#B9794A` | secondary | Hover states, icons, arrows, large accent text, secondary button border |
| `sage` | `#8A9A74` | **10%** | Tags, badges, highlights, small decorative touches (dots, rules, the hero italic highlight) |
| `charcoal` | `#2B2420` | — | Body copy |
| `muted` *(derived)* | `#6B584B` | — | Captions, meta, secondary text (still AA on cream) |
| `line` *(derived)* | `#E3D2BC` | — | 1px hairline rules and card borders (same as sand) |
| `line-strong` *(derived)* | `#4A2C1D` | — | Section-header rules and focus-critical borders (same as espresso) |
| `cursor` *(derived)* | `#D63A18` | <1% | **The site cursor only** — see §3.5. Never used for text, badges or decoration |

**Measured contrast (so colour stays functional):**

| Pair | Ratio | Verdict |
|---|---|---|
| Charcoal on Cream | 13.1 : 1 | AAA — body text |
| Espresso on Cream | 10.8 : 1 | AAA — headings, nav, buttons |
| Cream on Espresso | 10.8 : 1 | AAA — primary button text |
| Muted `#6B584B` on Cream | 5.8 : 1 | AA — captions/meta |
| Charcoal on Sage | 5.1 : 1 | AA — text inside sage tags/badges |
| Caramel on Cream | 3.05 : 1 | **Large text (≥24px or 18.66px bold) and UI/icons only** — never small body copy |
| Sage on Cream | 2.6 : 1 | **Non-text only** (fills, dots, rules) — never text on cream |
| Espresso on Sage | 4.2 : 1 | Large text only |
| **Cursor vermilion `#D63A18` on Cream** | **4.0 : 1** | Cursor square only (non-text pointer mark, ≥ 3 : 1) |
| **Cursor vermilion `#D63A18` on Sand** | **3.2 : 1** | Cursor square only (≥ 3 : 1) |
| Cream on Cursor vermilion | 4.0 : 1 | Below AA for small text — never put small text on vermilion |
| **Original vermilion `#FF4D1C` on Cream** | **2.84 : 1** | Fails for text and even under 3 : 1 for UI icons — not used |

**Where vermilion went:** on a dark canvas vermilion worked (5.9 : 1), but on cream paper `#FF4D1C` drops to 2.84 : 1 and cannot carry text. You asked to keep the shahimim cursor, whose square is vermilion (`#FF5A3D` there). That gives vermilion the perfect home: **it appears only in the cursor square**, darkened one notch to `#D63A18` so the pointer clears 3 : 1 on both Cream and Sand. Everything else follows your 60/30/10 palette — Sage = 10% tags/badges/highlights, Caramel = large accents/hover/icons. Over the inverted Espresso footer the cursor square flips to Cream (§3.5). If you'd rather have a quieter cursor, change one token (`--color-cursor`) to Espresso and vermilion disappears completely.

Usage rules:

- 60% of any viewport should be Cream. Sand fills cards, panels, image placeholder blocks, the marquee strip, table row hovers — never the whole page.
- Espresso carries structure: every heading, the wordmark, primary buttons, section rules.
- Body copy is **Charcoal**, never pure black, never caramel/sage.
- Sage appears as: tag/badge fills (`bg-sage text-charcoal`), small square bullets, the hero highlight stroke/underline, active-nav marker. Keep it under ~10% of the page.
- Selection: Sage background, Charcoal text. Focus ring: 2px Espresso, 2px offset.
- Inverted blocks (e.g. Footer, or one full-bleed "featured" panel) may flip to Espresso background + Cream text + Caramel links + Sage tags — use the same tokens.

### 3.2 Typography

| Role | Family (all free, self-hosted via Fontsource) | Notes |
|---|---|---|
| Display | **Archivo Variable** | 600–800 weight, tight tracking, poster-like Swiss grotesk, Espresso colour |
| Body / UI | **Geist Variable** | 400–500, neutral, technical, Charcoal colour |
| Micro-labels / metadata | **Geist Mono Variable** | uppercase, 11–12px, tracking 0.08em, Espresso or Muted |
| Editorial accent | **Instrument Serif** italic | 1–3 words only: hero word, pull quotes |
| Handwriting (optional) | **Kalam** or **Caveat** | 2–3 margin notes total, Espresso ink with Caramel arrow |

Fluid scale:

| Token | Size | Line-height | Tracking |
|---|---|---|---|
| `display` | `clamp(3.5rem, 11vw, 10rem)` | 0.88 | −0.04em |
| `h2` | `clamp(2.25rem, 5.5vw, 5rem)` | 0.95 | −0.03em |
| `h3` | `clamp(1.5rem, 2.5vw, 2.5rem)` | 1.05 | −0.02em |
| `body` | `1rem` (1.0625 on large screens) | 1.55 | 0 |
| `small` | `0.875rem` | 1.5 | 0 |
| `label` | `0.75rem` mono | 1.2 | +0.08em, uppercase |

Hero accent treatment: the serif italic word sits in Espresso with a Caramel hand-drawn underline/squiggle and, optionally, a Sage highlight swipe behind it (Charcoal-on-sage contrast is fine; large espresso text over sage also passes).

Rules: flush left, ragged right · body paragraphs max `65ch` · never centre body copy (only short section intros on mobile if unavoidable) · headings use `text-wrap: balance`.

### 3.3 Grid, spacing, shape

- Page max-width `90rem` (1440px), horizontal padding `clamp(1.25rem, 4vw, 4rem)`, 12 columns, gutter `clamp(1rem, 2vw, 2rem)`.
- Breakpoints: `sm 640` · `md 768` · `lg 1024` · `xl 1280` (Tailwind defaults are fine).
- Section vertical rhythm: `clamp(6rem, 12vw, 10rem)`.
- Every top-level section opens with a hairline rule + mono kicker row: `01 — SELECTED WORK` (Espresso) on the left, a meta note on the right (`2021 → 2026`, Muted).
- **Radius 0. Shadows none.** Borders are 1px `line` (sand) for cards and `line-strong` (espresso) for section rules. Hover states: text/arrow → `caramel`, rows → `sand` background, links get an underline that slides in.
- Optional "printed sheet" touch: hairline column rules at the page edges (`border-x border-line`) on desktop, and a subtle paper grain (CSS noise SVG at 3–4% opacity) on the body if it doesn't muddy screenshots.

### 3.4 Motion

- Duration 200–500ms, `ease-out`; reveal = 12–16px rise + fade once in view (IntersectionObserver or CSS `animation-timeline: view()`).
- Hover previews on work rows (desktop only, pointer: fine): image follows the cursor in a fixed-size box, straight (no tilt — Swiss), 1px Espresso border, sand backing.
- One kinetic marquee strip of tools/disciplines on Sand between hero and work.
- Project panels expand smoothly (grid-template-rows `0fr → 1fr` or measured height); respect reduced motion by toggling instantly.
- Always honour `prefers-reduced-motion: reduce` (disable reveals, marquee, smooth scrolling, panel animation).
- Start CSS-only. No animation library in v1.

### 3.5 Cursor — the shahimim cursor, adapted to Swiss Ink

Pulled from the live shahimim.com implementation: `body { cursor: none }`, a fixed `data-site-cursor` wrapper (`z-index: 10000`, `pointer-events: none`) holding a **14×14px square** (`border-radius: 0`, no ring, no blend mode) plus a label span, positioned at the pointer with `translate(-7px, -7px)`. We keep the mechanics and dress it in our tokens.

**Enabled only when:** `(hover: hover) and (pointer: fine)` and `prefers-reduced-motion` is not `reduce`. Touch devices get the native cursor and no cursor element is rendered. One `<SiteCursor />` mounted once in `App.tsx`, driven by `useSiteCursor()` (~120 lines, no library).

| State | Behaviour |
|---|---|
| **Default** | 14×14px square, `--cursor-color` = **Cursor vermilion `#D63A18`**, centred on the pointer. `left/top` updated inside `requestAnimationFrame`; fade in 0.2s ease-out on window enter, hidden on window leave and until the first pointer move. |
| **Pressed** | Inner row scales to `0.75` (`transform 0.1s ease-out`), as in the reference. |
| **Hover interactive** (`a[href]`, `button`, `summary`, `label[for]`, inputs, project rows, `[data-cursor]`) | Square grows 14 → 22px (`width/height 0.12s ease-out`). If the element carries a label, the label appears 10px to the right of the square (`gap: 10px`, `transform-origin: left center`). |
| **Labels** | Text animates character-by-character in and out with ease-out cubic easing (~40–160ms depending on length) — exactly like the reference's typing label. Source: `data-cursor-label="…"` / `data-cursor-text="…"` on the hovered element, or the automatic fallbacks below. |
| **Label style (ours)** | Geist Mono, 12px, uppercase, tracking 0.08em, **Espresso**. The reference uses 15px system sans in cursor colour; we switch to mono + Espresso so the label is AA on Cream (10.8 : 1) and matches the Swiss label system. |
| **Inverted areas** | On any element inside `[data-cursor-invert]` (the Espresso contact/footer block), the square flips to **Cream** and the label to Cream — vermilion is only 2.7 : 1 on Espresso. Detected in the `pointermove` handler via `closest('[data-cursor-invert]')`, applied as `data-invert` on the wrapper. |
| **Over selectable text / inputs** | The square hides and the **native I-beam/caret** shows, using the reference's caret hit-test (`caretRangeFromPoint` / `caretPositionFromPoint` + `elementFromPoint`, 6px padding, skipping inputs and elements with `user-select: none`). Leaving text brings the square back after ~90ms. |
| **Pill mode** *(optional, kept from the reference)* | For one or two "Coming soon" playground tiles: a filled pill label instead of square + text (`padding: 6px 10px`). Use an **Espresso pill with Cream text** (vermilion pills fail small-text contrast). |

**Automatic labels** (same idea as the reference's "Visit" / "Open case study" rules):

| Hovered thing | Label |
|---|---|
| External `http(s)` link | `VISIT ↗` |
| `mailto:` link | `EMAIL` |
| `Résumé ↓` / CV link | `DOWNLOAD CV` |
| Collapsed project row | `OPEN PROJECT` *(override via `data-cursor-label` if a shorter word reads better)* |
| Expanded project row / panel close | `CLOSE PROJECT` |
| Social links | element label, e.g. `LINKEDIN ↗` (or `VISIT ↗`) |
| Plain nav anchors / marquee / images | square grows, no label |
| Hero status pill | `OPEN TO WORK` (optional) |

**Accessibility guardrails:** wrapper is `aria-hidden="true"`; keyboard users get the normal 2px Espresso focus ring and lose nothing (every label is redundant with visible text); the custom cursor is pointer-only decoration and must never be the only way to learn something; hover growth never shifts layout; the component cleans up every listener and the `html.has-custom-cursor` class on unmount. Under `prefers-reduced-motion: reduce` the custom cursor is not enabled at all.

**Files:** `src/components/ui/SiteCursor.tsx` + `src/hooks/useSiteCursor.ts`. CSS: `html.has-custom-cursor, html.has-custom-cursor * { cursor: none }` (with inputs/textareas/selects excluded), and `--cursor-color: #d63a18` in `@theme` as `--color-cursor`.

### 3.6 Tailwind v4 tokens (starting point for `src/index.css`)

```css
@import "tailwindcss";

@theme {
  /* palette — 60 / 30 / 10 */
  --color-cream: #f5ece0;        /* 60%  page background */
  --color-sand: #e3d2bc;         /* 30%  cards, panels, dividers, row hover */
  --color-espresso: #4a2c1d;     /* 30%  headings, nav, buttons, strong rules */
  --color-caramel: #b9794a;      /*      hover, icons, large accent text */
  --color-sage: #8a9a74;         /* 10%  tags, badges, highlights, dots */
  --color-charcoal: #2b2420;     /*      body text */
  --color-muted: #6b584b;        /*      captions, meta (AA on cream) */
  --color-line: #e3d2bc;         /*      hairlines, card borders */
  --color-line-strong: #4a2c1d;  /*      section rules */
  --color-cursor: #d63a18;       /*      the site cursor square only (§3.5) */

  /* type */
  --font-display: "Archivo Variable", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Geist Variable", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "Geist Mono Variable", ui-monospace, monospace;
  --font-serif: "Instrument Serif", ui-serif, Georgia, serif;
  --font-hand: "Kalam", cursive;

  --text-display: clamp(3.5rem, 11vw, 10rem);
  --text-display--line-height: 0.88;
  --text-display--letter-spacing: -0.04em;
  --text-h2: clamp(2.25rem, 5.5vw, 5rem);
  --text-h2--line-height: 0.95;
  --text-h2--letter-spacing: -0.03em;
  --text-h3: clamp(1.5rem, 2.5vw, 3rem);
  --text-h3--line-height: 1.05;
  --text-h3--letter-spacing: -0.02em;
  --text-label: 0.75rem;
  --text-label--line-height: 1.2;
  --text-label--letter-spacing: 0.08em;

  /* layout */
  --container-page: 90rem;
  --spacing-section: clamp(6rem, 12vw, 10rem);
  --spacing-gutter: clamp(1rem, 2vw, 2rem);
  --spacing-margin: clamp(1.25rem, 4vw, 4rem);
}
```

Then in `@layer base`: body = Cream bg + Charcoal text + `font-sans`; headings = Espresso + `font-display`; `::selection` = Sage bg + Charcoal text; `:focus-visible` = 2px Espresso outline, 2px offset; a skip-link; `scroll-behavior: smooth` only inside `@media (prefers-reduced-motion: no-preference)`; `scroll-padding-top` equal to header height for anchor jumps. Reusable pieces become small components, not `@apply` soup: `<Container>`, `<Section>` (with `index`, `label`, `meta` props), `<Label>`, `<ArrowLink>`, `<Button>`, `<Marquee>`, `<HandNote>`, `<StatusPill>`, `<DotField>`.

---

## 4. Site map — single page

One route: `/`. Navigation uses in-page anchors (`#work`, `#experience`, `#about`, `#contact`). Projects do **not** get their own URL; each one opens as an inline **project sheet** inside the Work section, deep-linkable via hash (`#work/<slug>`), which auto-expands that project on load and when the hash changes.

### Section by section

1. **Header** — left: wordmark/monogram (`NAME®` or `N.`, Archivo 700, Espresso). Centre/right: `Work · Experience · About · Contact` in mono labels, active section gets a Sage marker or Caramel underline. Far right: `Résumé ↓` secondary button (Espresso border, hover → Caramel border/text) + status pill (Espresso bg, Cream text, Sage dot) `Open to work`. Sticky, Cream background with a 1px sand bottom border; on scroll, background `cream/90` + backdrop blur. Mobile: hamburger → full-screen Cream overlay with oversized Espresso links, body scroll locked, Esc closes. Cursor: the square grows on all links; `Résumé ↓` types `DOWNLOAD CV`.
2. **Hero (100svh)** — top meta row (mono, Muted): `PORTFOLIO — 2026` / `BASED IN <CITY>` / `LOCAL TIME HH:MM`. Headline, 3 lines max, in Espresso Archivo 700, e.g. *"<Name> designs and builds products that feel inevitable."* — one phrase in Instrument Serif italic with a Caramel hand-drawn squiggle + optional Sage highlight swipe. One handwritten margin note with an arrow (e.g. "that's me →" pointing at the status pill). Background: faint **espresso dot field** (`radial-gradient` dots at 24px pitch, 1px, ~10% opacity, radial mask fading out) — optional slow twinkle on a few dots. Bottom-left: mono caption `SCROLL ↓`.
3. **Marquee strip** — full-bleed Sand band with Espresso mono uppercase items separated by `✳` or `+`: `PRODUCT DESIGN · DESIGN ENGINEERING · PROTOTYPING · DESIGN SYSTEMS · …`. Slow, pauses on hover, stops under reduced motion (duplicated track + CSS translateX).
4. **01 — Selected Work** — a Swiss **index table**: each row is a button = `index` (mono, Muted) · project statement title (Archivo, 2–3rem, Espresso) · company + year (mono, Muted) · arrow `↗` turning Caramel on hover. Hover: row bg Sand, title nudges 8px right, preview image follows cursor (desktop); the cursor square grows and types `OPEN PROJECT` (`CLOSE PROJECT` on the open row). Clicking a row expands the **project sheet** inline beneath it (accordion, one open at a time or several — one at a time recommended):
   - Project sheet on Cream inside a Sand-bordered block: mono kicker (`CASE STUDY — 0N`) + meta grid (`ROLE` / `YEAR` / `TEAM` / `SCOPE`), a one-line summary, then structured blocks (`CONTEXT`, `PROBLEM`, `PROCESS`, `OUTCOME` with numbers in large Espresso type, `REFLECTION`), image gallery (1-up or 2-up, hard edges, mono captions), and links (`LIVE ↗` / `PROTOTYPE ↗`).
   - Accessibility: row is a `<button aria-expanded aria-controls>`, panel has `role="region"` + `aria-labelledby`, focus stays on the button, Esc or second click collapses. Closed panels are hidden from tab order and screen readers (`hidden` attribute / `inert`), not just visually collapsed.
   - Deep link: opening a project updates `location.hash` to `#work/<slug>` (via `history.replaceState` to avoid scroll jumps); on load and `hashchange`, the matching project expands and scrolls into view.
   - Optional above the index: 2 featured projects as large 6/6 image cards (hard edges, Sand caption bar) — only if the images are strong. Start with the index only.
5. **02 — Experience** — CV as a four-column table (`YEAR` | `ROLE` | `COMPANY` | `NOTE`), hairline Sand rows, 8–10 entries max; on mobile it becomes stacked cards (year + role on one line, company + note below). Below: two columns — **Education** and **Recognition** (awards, talks, certifications). Bottom right: `Download CV ↓` (`public/cv/cv.pdf`, opens in new tab) + `Full profile on LinkedIn ↗`.
6. **03 — About & Toolkit** — 12-col split: left 5 cols = portrait (warm-toned or B&W, hard edges, 1px Espresso rule or a Sand backing block offset 12px), right 7 cols = 2 short paragraphs in Geist 1.125rem Charcoal, then a **toolkit grid**: `DESIGN` / `BUILD` / `ALSO` as mono labels + comma lists, separated by Sand hairlines. Optional Cherry-style "Now" line: `Currently — learning X, reading Y, based in Z`.
7. **04 — Playground** *(optional, only if there is real content)* — tight 3-col (desktop) / 2-col (tablet) / 1-col (mobile) grid of experiments: posters, side projects, photography, 3D, type specimens. Square-ish tiles on Sand, caption row under each: title + year in mono. 6–9 items max. Optional: one "coming soon" tile using the cursor's Espresso pill label.
8. **05 — Writing** *(optional)* — 4–6 rows: date (mono, Muted) · title (Espresso) · publication (`Substack`, `LinkedIn`, Muted) · `↗`. Drop it if there is nothing real yet and put writing links in About.
9. **06 — Contact / Footer** — inverted block (marked `data-cursor-invert` so the cursor square and label flip to Cream): Espresso background, Cream text. Oversized mailto link in display type (`hi@yourdomain.com ↗`, Cream, hover → Caramel, thick underline), social row (`GitHub · LinkedIn · X · Dribbble · …` in mono, Cream, hover Caramel), then footer strip with hairline top (Cream at 20%): `© 2026 <Name>` · `Built with React, TypeScript & Tailwind` · `Local time HH:MM` · `Back to top ↑`. The inversion gives the page a strong "back cover" and uses your Espresso share naturally.

**On preloaders:** skip them. They hurt perceived performance and duplicate the hero reveal.

---

## 5. Content model

All content lives in typed TypeScript modules so text edits never touch layout code. Shapes in `src/content/types.ts`, data in:

```text
src/content/
  types.ts        SiteMeta, Social, Project, ProjectSection, Experience, Education, Toolkit …
  site.ts         name, role, tagline, location, timezone, email, availability, socials[], seo
  projects.ts     Project[] — order = display order; slug drives #work/<slug>
  experience.ts   Experience[], education[], recognition[], toolkit
  writing.ts      WritingLink[] (optional)
  playground.ts   PlaygroundItem[] (optional)
```

Draft types:

```ts
type Social = { label: string; url: string; handle?: string }

type Project = {
  slug: string
  title: string                 // a statement, e.g. "Making a feed feel less like a slot machine"
  company?: string
  year: string
  role: string
  team?: string
  scope: string[]
  summary: string               // one line shown in the row hover / panel lead
  cover: string
  coverAlt: string
  tags: string[]
  links?: { label: string; url: string }[]
  sections: {
    label: string               // "CONTEXT" | "PROBLEM" | "PROCESS" | "OUTCOME" | "REFLECTION"
    heading?: string
    body: string[]
    images?: { src: string; alt: string; caption?: string }[]
  }[]
}

type Experience = { from: string; to: string | 'Present'; role: string; company: string; note?: string; location?: string }
type Education = { from: string; to: string; qualification: string; institution: string; note?: string }
type ToolkitGroup = { label: string; items: string[] }
```

Images go in `public/work/<slug>/` (WebP/AVIF, ~1600px wide max, compressed). CV in `public/cv/cv.pdf`. Portrait in `public/portrait.webp`.

### Content checklist (what to gather before/while building)

- [ ] Full name as it should appear, role/title, one-line pitch (your own words — not "passionate designer")
- [ ] Location, email, availability status, timezone
- [ ] Short bio (2–3 sentences) + longer "About" paragraph (4–6 sentences, first person)
- [ ] Portrait photo (high-res; we'll convert to WebP)
- [ ] **3–6 projects** (fewer, deeper > many, shallow). Per project: statement title, company, year, role, team, what you did, the problem, your process, outcome with real numbers, 2–5 images, live/prototype links. Bullets are fine — I can shape them into the sheet
- [ ] Experience list (role, company, dates, one-line note), internships, freelance, clubs
- [ ] Education, awards, certifications, talks
- [ ] Skills/tools grouped as Design / Build / Also
- [ ] CV as PDF (single file, < 2 MB, descriptive filename)
- [ ] Socials: GitHub, LinkedIn, X, Dribbble, Behance, Instagram, Substack, etc.
- [ ] Optional: playground items (6–9), writing links (4–6)
- [ ] Domain name (if any)

While content is missing, build with realistic placeholder content in `src/content/` (not lorem ipsum) so layout is tested against real lengths; replace before launch.

---

## 6. Tech stack & structure

**Additions to the current scaffold:**

| Package | Why |
|---|---|
| `tailwindcss` + `@tailwindcss/vite` | Tailwind v4 — CSS-first config via `@theme` (no `tailwind.config.js` needed) |
| `@fontsource-variable/archivo`, `@fontsource-variable/geist`, `@fontsource-variable/geist-mono`, `@fontsource/instrument-serif`, `@fontsource/kalam` | Self-hosted fonts, no external requests, no Google Fonts FOUT |
| `clsx` | Conditional class names |
| `lucide-react` *(optional)* | Only for the few icons that aren't typographic (`↗`, `↓`, `←`, `+`, `−` are plain characters) |
| `prettier` + `prettier-plugin-tailwindcss` | Consistent class ordering |

**Explicitly not needed for a single page:** `react-router`, animation libraries, UI kits (shadcn/MUI), state managers, CSS-in-JS, a CMS, a contact-form backend (use `mailto:` + socials; add Formspree/Web3Forms only if a form is truly needed).

```text
my-portfol/
├─ AGENTS.md                  ← project rules opencode reads every session
├─ PLAN.md                    ← this file
├─ docs/
│  ├─ DESIGN.md               ← expanded design system (once the accent question is settled)
│  ├─ CONTENT.md              ← filled content checklist / copy drafts
│  └─ reference/              ← screenshots of the two references (inspiration only)
├─ public/
│  ├─ cv/cv.pdf · portrait.webp · og.png · favicon.svg
│  └─ work/<slug>/*.webp
├─ src/
│  ├─ main.tsx · App.tsx (single-page composition) · index.css (Tailwind + @theme + base)
│  ├─ components/
│  │  ├─ layout/    Header.tsx · MobileMenu.tsx · Footer.tsx · Container.tsx · Section.tsx
│  │  ├─ ui/        Label.tsx · ArrowLink.tsx · Button.tsx · Marquee.tsx · HandNote.tsx · StatusPill.tsx · DotField.tsx · SiteCursor.tsx
│  │  └─ home/      Hero.tsx · WorkIndex.tsx · ProjectRow.tsx · ProjectPanel.tsx · ExperienceTable.tsx · About.tsx · PlaygroundGrid.tsx · WritingList.tsx · Contact.tsx
│  ├─ content/      types.ts · site.ts · projects.ts · experience.ts · writing.ts · playground.ts
│  ├─ hooks/        useSiteCursor.ts · useLocalTime.ts · useActiveSection.ts · useHashOpen.ts · usePrefersReducedMotion.ts · useMediaQuery.ts
│  └─ lib/          cn.ts
└─ .opencode/
   ├─ commands/     section.md · design-review.md · responsive-check.md
   └─ skills/       swiss-design/SKILL.md   (optional, later)
```

---

## 7. Using design references with opencode + VS Code

### 7.1 The loop that works

```text
reference → extraction → brief → AGENTS.md → one section at a time → screenshot → critique → fix → repeat
```

1. **Capture.** Screenshot each reference (and any page you like later) into `docs/reference/`. I can already extract computed tokens from any live page on request (that's how section 1 was made) — fonts, colours, sizes, structure.
2. **Extract, don't copy.** Write down *principles* (grid, hierarchy, tone, one or two signature interactions) and translate them into **our** tokens. Never paste another site's CSS or clone its layout 1:1.
3. **Write the brief into the repo.** `AGENTS.md` at the project root is loaded automatically by opencode every session. Put the non-negotiables there: stack, palette + ratios, rules ("radius 0, no shadows, Espresso headings, Charcoal body, Caramel accents only at large sizes, Sage ≤ 10%, `--color-cursor` is the only place vermilion appears"), cursor rules (§3.5: hidden on touch, disabled under reduced motion, native caret over text, labels in Geist Mono Espresso), file conventions, commands (`npm run dev`, `npm run build`, `npm run lint`). Long reference material (this file, `docs/DESIGN.md`) lives alongside and is linked from `AGENTS.md`. Alternatively list extra files in `opencode.jsonc` under `instructions: ["PLAN.md", "docs/DESIGN.md"]`.
4. **One section per session.** Ask for a single section with its states (default / hover / active / expanded / mobile / reduced-motion) and the acceptance criteria. Review in the browser before moving on. Long "build the whole site" prompts produce average everything.
5. **Close the visual loop.** Run `npm run dev`, open `http://localhost:5173` in the opencode browser/Review pane (or VS Code's Simple Browser), screenshot at **390 / 768 / 1440 px**, read it, compare with the brief. opencode can drive the browser itself: open the page, screenshot, check console errors.
6. **Critique prompt after every section** (paste as-is):
   > Act as a Swiss graphic design director. Review the Hero section against PLAN.md §3 and the references in docs/reference. Check the 60/30/10 colour balance and contrast rules. List the 5 biggest visual problems (hierarchy, spacing, alignment, type, colour) with concrete fixes, then apply the fixes. Don't add new colours, radii, shadows or sections.

### 7.2 Reusable opencode commands (project files)

Create `.opencode/commands/` markdown files — each becomes a slash command in opencode:

```md
<!-- .opencode/commands/section.md -->
Build the $1 section on the single-page home following PLAN.md and AGENTS.md.
Use content from src/content/. Cover mobile (390px), tablet (768px) and desktop (1440px),
keyboard focus, hover/expanded states and prefers-reduced-motion. Run lint and build when done.
```

```md
<!-- .opencode/commands/design-review.md -->
Act as a Swiss graphic design director. Review $ARGUMENTS against PLAN.md §3 and
AGENTS.md: hierarchy, grid alignment, spacing rhythm, type scale, colour discipline
(60/30/10), responsiveness, accessibility. List problems with concrete fixes first, then apply them.
```

```md
<!-- .opencode/commands/responsive-check.md -->
Start the dev server if needed, open $ARGUMENTS in the browser at 390, 768 and 1440 px,
screenshot each, check the console for errors and report anything broken or overflowing.
```

For a deeper, reusable design checklist, add a project skill later at `.opencode/skills/swiss-design/SKILL.md` (frontmatter `name` + `description`, then the rules), or pin a command to the plan agent in frontmatter (`agent: plan`).

### 7.3 VS Code setup

- Extensions: **Tailwind CSS IntelliSense**, **ESLint**, **Prettier**, **Error Lens**.
- Settings: format on save with Prettier.
- Terminal: `npm run dev` stays running; keep opencode in a side panel/second terminal; use Source Control view for commits (after `git init`).
- Let opencode own files; you review diffs in VS Code before committing.

### 7.4 Where to pull more reference & assets

**Portfolio / web design galleries:** Wall of Portfolios, Awwwards (browse the *Swiss Modernism 2.0* / *Swiss Style* collections), Godly, Land-book, Lapa Ninja, SiteInspire, Httpster, Minimal Gallery, Refero.design, Mobbin (mobile/app patterns), Dribbble & Behance (details only, not layouts).

**Swiss & typography:** Fonts In Use, Typewolf, Swiss Style archives (swissstyle.com, Museum für Gestaltung eMuseum), "International Typographic Style" articles — use for grid/layout study, not for copying.

**Assets:** Fontsource or Google Fonts (type) · Lucide / Phosphor (icons, sparingly) · Unsplash / your own photos · squiggle SVGs drawn by hand or generated with opencode · CSS `radial-gradient` for the dot field (no image needed) · Squoosh or `sharp` to convert images to WebP/AVIF.

**Rule of thumb:** take *one* idea per reference, write it into the brief in your own words, then implement it with your tokens.

---

## 8. Roadmap

| Phase | Deliverable | Done when |
|---|---|---|
| **0 · Content inventory** | `docs/CONTENT.md` filled (or at least hero text, 3 projects, experience, socials, CV) | Enough real copy to test real line lengths |
| **1 · Foundation** | `git init`; Tailwind v4 + fonts installed; demo removed; palette tokens + `@layer base`; `Container`, `Section`, `Label`, `ArrowLink`, `Button`; `AGENTS.md`; delete unused `App.css` demo styles | `npm run dev` shows a clean Cream page with an Espresso heading, a Sage tag and a Caramel hover link |
| **2 · Home skeleton** | Header + MobileMenu, Hero, Marquee, WorkIndex + ProjectPanel (expand/collapse + hash deep link), ExperienceTable, About, inverted Contact/Footer (Playground & Writing only if content exists); put `data-cursor-label` / `data-cursor-invert` attributes in place as sections are built | Full page reads well at 390 / 768 / 1440 with placeholder content; keyboard + screen-reader pass on the accordion; lint + build pass |
| **3 · Signature details** | **Shahimim-style square cursor first** (`SiteCursor` + `useSiteCursor`: grow, typed labels, auto labels, pill mode, inversion, text/inputs fallback, touch + reduced-motion off), then dot-field hero, serif italic accent + hand-drawn squiggle, handwritten notes, row hover previews, scroll reveals, local-time/status pill, active-section nav, paper grain (optional) | Cursor feels instant, never lags, labels type cleanly; native I-beam appears over text; footer flips it to Cream; details feel like punctuation; reduced-motion disables them; no jank on scroll |
| **4 · Content & polish** | Real copy, images, CV, OG image, favicon, meta/JSON-LD | Lighthouse ≥ 90 perf, ≥ 95 a11y/best-practices/SEO on mobile; no console errors |
| **5 · Launch** | Deploy to Vercel (or Netlify), custom domain, optional analytics | Live URL works on the Wall of Portfolios submission form and LinkedIn |

Rough effort: Phases 1–2 in one or two sessions, Phase 3 in one or two more, then polish. Don't start Phase 3 until Phase 2 is solid.

---

## 9. Quality bar

- **Accessibility:** semantic landmarks (`header/nav/main/section/footer`), one `h1`, visible focus ring (2px Espresso, offset 2px), skip-to-content link, `aria-current` on active nav anchor, `aria-expanded`/`aria-controls` on project rows, alt text on all images, contrast per §3.1 (Caramel and Sage never carry small text), `prefers-reduced-motion` respected, hit targets ≥ 40px, mobile menu traps focus and closes on Esc. The custom cursor is a pointer-only enhancement: not rendered on touch/coarse pointers, disabled under reduced motion, `aria-hidden`, native caret kept over text and inputs, never the sole carrier of information, focus ring unaffected (§3.5).
- **Performance:** self-hosted fonts with latin subset; WebP/AVIF images with explicit width/height; lazy-load below-the-fold images; no heavy JS; target LCP < 2.5s on 4G.
- **SEO:** descriptive `<title>`/meta description, Open Graph + Twitter card (`public/og.png` 1200×630 in the Cream/Espresso palette), favicon + monogram, JSON-LD `Person`, canonical URL.
- **Deployment:** Vercel (Vite preset, zero config) or Netlify. Single page → no SPA rewrite rules needed. Set the production domain in `site.ts` for canonical/OG URLs. Add analytics only if wanted (Vercel Analytics / Plausible).
- **CV:** stable descriptive filename (`firstname-lastname-cv.pdf`), opens in a new tab, mention "Last updated <Month Year>" in the footer if you update it often.

---

## 10. Open decisions before Phase 1

1. **Cursor colour** — vermilion square `#D63A18` (recommended: keeps the shahimim feel and gives your vermilion pick a safe home) · Espresso square (quieter; vermilion disappears entirely). Also confirm label wording: `OPEN PROJECT` vs `VIEW PROJECT`.
2. **Display face** — Archivo (recommended) · Geist-only (simpler, three fonts total) · another grotesk you like.
3. **Paper grain** — subtle CSS noise on the Cream background (recommended, very faint) · flat clean Cream.
4. **Content timing** — start with realistic placeholders when we build, or wait until your real content is in `src/content/`.
5. **Your details** — name as it should appear, role/title, one-line pitch, city/timezone, email, socials, CV file, 3–6 projects.
