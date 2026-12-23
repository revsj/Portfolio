# Revo Jalandoni — Portfolio

A single-page "living digital archive" for **Revo Jalandoni** — aspiring technologist, front-end developer, community builder, and content creator.

> Show up. Build things. Bring people together. Keep growing.

Built with Vite 8, React 19, TypeScript 6, and Tailwind CSS v4.

## Commands

```bash
npm install      # install dependencies
npm run dev      # local dev server (http://localhost:5173)
npm run build    # type-check + production build → dist/
npm run preview  # preview the production build
npm run lint     # ESLint
```

## The page

`Header → Hero → motto marquee → 01 Projects → 02 Leadership & community → 03 Events → 04 About & Toolkit → 05 Contact / inline footer`

- **Projects** expand inline and deep-link to `#work/<slug>` (e.g. `#work/terrawindow`). Only one sheet is open at a time.
- **Stories** — every Leadership & community entry and every Event has a **Read the story** trigger that opens a full-screen reading overlay deep-linked at `#story/<slug>` (19 stories: 11 Leadership & community + 8 Events). Each story has its article, takeaways/quote, a photo gallery of every image from that topic's Assets folder (centered 2-column grid on desktop, 1 column on mobile, uniform 16:10 frames, click-to-enlarge lightbox), tags, and a "With thanks to" credits block for partner communities and key people. Close with Esc, the Close buttons, or browser Back; `#story/<slug>` opens directly. Focus is trapped while reading and returns to the trigger on close.
- **Documentation links** — event entries, matching leadership rows (e:Novassador, AWSUP Host, Nova's Launchpad QA Judge), and their stories link out to Facebook posts, Instagram reels, and TikTok videos. The same link groups are reused across sections, so `documentation.ts` keeps them in one place.
- **About portrait** — Hero Fig. 01 and the About section use the same single photo (no slideshow controls in About).
- **Contact links** — Hero keeps Email and Download CV; the footer's **Elsewhere** list carries LinkedIn, GitHub, Facebook, Instagram, TikTok, and Download CV.
- **Slideshows** (campaign, roles, events) are manual only — no autoplay. They have Prev/Next buttons, a counter, `←`/`→` keys when focused, and touch swipe. Non-featured events expand their photos inline via a **Photos** toggle.
- **Certifications** render as a gallery of certificate images grouped by issuer; selecting one opens an accessible lightbox (Esc to close, arrows to browse, focus trap, focus returns to the card).
- **Location and time are not displayed** — no local clock, timezone, or home city in the hero, menu, or footer. Event venues and school/organization names stay as factual context.
- **Custom cursor** follows the pointer on fine-pointer devices, types labels next to project rows and external links, flips to Cream over `[data-cursor-invert]` blocks, re-checks what is under a stationary pointer after clicks (so labels don't linger over opened overlays), and steps aside for the native I-beam over selectable text. Disabled on touch and under `prefers-reduced-motion`.
- **Motion** is limited to the marquee, section reveals, sheet open, and small hover transitions, and is disabled or reduced under `prefers-reduced-motion`.
- **Palette** (60 / 30 / 10): Cream `#F5ECE0`, Sand `#E3D2BC`, Espresso `#4A2C1D`, Caramel `#B9794A`, Sage `#8A9A74`, Charcoal `#2B2420`. Signal vermilion `#D63A18` is reserved for the cursor square only.
- **Type** (self-hosted via Fontsource): Archivo Variable (display), Geist Variable (body), Geist Mono Variable (labels), Instrument Serif italic (accents), Kalam (handwritten notes).

## Project structure

```text
public/                  static files served as-is (favicon, portrait, CV, WebP images, story galleries)
src/
├─ components/
│  ├─ layout/            Header, Section + Container
│  ├─ sections/          Hero, Marquee, Projects, Experience, Events, About, Contact
│  ├─ story/             StoryReader (overlay + hash history), StoryGallery (grid + lightbox), StoryLink, storyEvents
│  └─ ui/                SiteCursor, Badge + Pending, Portrait, Slideshow, CertificateGallery
├─ content/              ← all copy and data live here (see docs/CONTENT.md)
│  ├─ site.ts            name, roles, hero, email, portrait, CV, socials, nav
│  ├─ projects.ts        5 featured projects + "More projects" strip
│  ├─ experience.ts      featured NESCAFÉ campaign + one flat Leadership & community list
│  ├─ events.ts          featured events + "also in the room" list
│  ├─ documentation.ts   shared documentation links for events and e:Novassador
│  ├─ stories.ts         19 long-form stories (article, takeaways, credits, links)
│  ├─ story-images.ts    photo gallery helpers + alt/caption for all 137 story images
│  ├─ about.ts           bio, values, education, toolkit groups, certifications
│  └─ types.ts           shared content types
├─ hooks/                useSiteCursor, useHashOpen, useActiveSection, useReveal
├─ lib/cn.ts             tiny className joiner
├─ index.css             Tailwind v4 theme tokens + base + cursor/marquee/reveal styles
└─ App.tsx               page composition
docs/CONTENT.md          how to add real photos, links, and missing info
docs/portfolio-brief.md  approved source brief (internal reference)
PLAN.md                  original design brief and research notes
```

## Adding content and assets

Everything unfinished is intentionally marked in the UI (dashed **"to be added"** labels) instead of being faked. To replace those placeholders with real content, follow [`docs/CONTENT.md`](docs/CONTENT.md).
