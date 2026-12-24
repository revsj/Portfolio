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

`Header → Hero → motto marquee → 01 Projects → 02 Leadership & community → 03 Events → 04 About (Toolkit) → 05 Contact / inline footer`

- **Projects** expand inline and deep-link to `#work/<slug>` (e.g. `#work/terrawindow`). Only one sheet is open at a time.
- **Stories** — every Leadership & community entry and every Event has a **Read the story** trigger that opens a full-screen reading overlay deep-linked at `#story/<slug>` (17 unique stories: 9 Leadership & community + 8 Events). Nova's Launchpad and Build Over Nights role rows reuse their event story, and legacy hashes (`#story/nova-launchpad-qa`, `#story/awsup-host`) resolve to the canonical event story. Each story has its article, takeaways/quote, a photo gallery of every image from that topic's Assets folder (centered 2-column grid on desktop, 1 column on mobile, uniform 16:10 frames, click-to-enlarge lightbox), tags, and a "With thanks to" credits block for partner communities and key people. Close with Esc, the Close buttons, or browser Back; `#story/<slug>` opens directly. Focus is trapped while reading and returns to the trigger on close.
- **Documentation links** — event entries, matching leadership rows (e:Novassador, AWSUP Host, Nova's Launchpad QA Judge), and their stories link out to Facebook posts, Instagram reels, and TikTok videos. The same link groups are reused across sections, so `documentation.ts` keeps them in one place.
- **Portraits** — Hero Fig. 01 uses `revo-portrait.webp` (from `Profile/other2.jpg`); About & Toolkit uses `revo-about-portrait.webp` (cropped from `Profile/Main profile.jpg`). Single images, no slideshow controls in About. The Hero figure keeps its Fig. 01 caption, handwritten note, and no decorative arrow.
- **Contact links** — the Hero has one primary path to Projects; Contact holds the email, social links, and CV download.
- **Slideshows** (campaign, roles, events) are manual only — no autoplay. They have Prev/Next buttons, a counter, `←`/`→` keys when focused, and touch swipe. Non-featured events expand their photos inline via a **Photos** toggle.
- **Certifications** render as a gallery of certificate images grouped by issuer; selecting one opens an accessible lightbox (Esc to close, arrows to browse, focus trap, focus returns to the card).
- **Location and time are not displayed** — no local clock, timezone, or home city in the hero, menu, or footer. Event venues and school/organization names stay as factual context.
- **Custom cursor** follows the pointer on fine-pointer devices, types labels next to project rows and external links, flips color over `[data-cursor-invert]` blocks, re-checks what is under a stationary pointer after clicks, and becomes a vermilion caret over selectable text. Disabled on touch and under `prefers-reduced-motion`; form controls keep native cursor behavior.
- **Theme** has a persistent light/dark toggle in the header. Both modes use the Swiss Ink palette, with the dark theme swapping surface and ink roles. When supported, a 2.5-second circular reveal expands from the toggle; reduced-motion preferences disable the animation.
- **Opening sequence** plays once per browser session on a normal home visit: dots fade in, a vermilion square appears from the center and moves aside to reveal "Revo Jalandoni", the roles cycle Developer → Community Builder → Content Creator, then a dashed scissor cut splits the screen to reveal the already-loaded homepage. It follows the current light/dark theme, lasts about 3 seconds, and can be skipped with the visible **Skip** button or Esc. It does not play for reduced-motion users or direct links to a section, project, or story, and the homepage mounts underneath without waiting for it. A `sessionStorage` flag (`portfolio-intro-seen`) prevents replay for the rest of the session.
- **Interactive dot background** is one fixed, pointer-transparent canvas behind all content. Dots appear only in empty background — never behind or over text, images, cards, controls, the header, or open sheets and pop-ups — with a clear buffer and a soft fade around every content box. A content mask recalculates on scroll, resize, font/image loads, and layout or overlay changes. A grid of small dots drifts gently in open areas only, pushes away from the pointer with a spring back without entering content, and lets nearby dots shift toward cursor vermilion. Dots are soft brown in light mode and soft cream in dark mode, switching with the theme; touch taps and swipes react without blocking scroll. Small screens thin the grid or hide it when little open space remains. Paused while the tab is hidden and rendered as a static masked grid under `prefers-reduced-motion`. The opening sequence uses a CSS dot grid that matches this spacing and alpha during playback; the canvas takes over afterward.
- **Depth motion** adds cursor-following 3D tilt to portfolio images on mouse hover and drag-responsive tilt on touch. Images ease back over 1.5 seconds; reduced-motion preferences disable the effect.
- **Section dividers** use dashed cut lines with a scissors mark. The custom cursor becomes an orange caret over selectable text; form controls keep their native cursor.
- **Motion** is limited to the opening sequence, marquee, section reveals, sheet open, and small hover transitions, and is disabled or reduced under `prefers-reduced-motion`.
- **Palette** (60 / 30 / 10): Cream `#F5ECE0`, Sand `#E3D2BC`, Espresso `#4A2C1D`, Caramel `#B9794A`, Sage `#8A9A74`, Charcoal `#2B2420`. Signal vermilion `#D63A18` is reserved for the cursor mark.
- **Type** (self-hosted via Fontsource): Archivo Variable (display), Geist Variable (body), Geist Mono Variable (labels), Instrument Serif italic (accents), Kalam (handwritten notes).

## Project structure

```text
public/                  static files served as-is (favicon, portrait, CV, WebP images, story galleries)
src/
├─ components/
│  ├─ layout/            Header, Section + Container
│  ├─ sections/          Hero, Marquee, Projects, Experience, Events, About, Contact
│  ├─ story/             StoryReader (overlay + hash history), StoryGallery (grid + lightbox), StoryLink, storyEvents
│  └─ ui/                OpeningIntro, DotField, SiteCursor, Badge + Pending, Portrait, Slideshow, CertificateGallery
├─ content/              ← all copy and data live here (see docs/CONTENT.md)
│  ├─ site.ts            name, roles, hero subline, email, portraits, CV, socials, nav
│  ├─ projects.ts        5 featured projects + "More projects" strip
│  ├─ experience.ts      featured NESCAFÉ campaign + one flat Leadership & community list
│  ├─ events.ts          featured events + "also in the room" list
│  ├─ documentation.ts   shared documentation links for events and e:Novassador
│  ├─ stories.ts         17 long-form stories (article, takeaways, credits, links) + legacy slug aliases
│  ├─ story-images.ts    photo gallery helpers + alt/caption for all 137 story images
│  ├─ about.ts           bio, values, education, toolkit groups, certifications
│  └─ types.ts           shared content types
├─ hooks/                useOpeningIntro, useDotField, useSiteCursor, useImageDepth, useHashOpen, useActiveSection, useReveal
├─ lib/                  cn.ts (className joiner), theme.ts (theme-change event name), intro.ts (opening-session rules), dotMask.ts (content-avoidance mask for the dot background)
├─ index.css             Tailwind v4 theme tokens + base + opening-intro/dot-field/cursor/marquee/reveal styles
└─ App.tsx               page composition
docs/CONTENT.md          how to add real photos, links, and missing info
docs/portfolio-brief.md  approved source brief (internal reference)
PLAN.md                  original design brief and research notes
```

## Adding content and assets

Everything unfinished is intentionally marked in the UI (dashed **"to be added"** labels) instead of being faked. To replace those placeholders with real content, follow [`docs/CONTENT.md`](docs/CONTENT.md).
