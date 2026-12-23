# Adding content & assets

Two rules keep the site honest:

1. **Files** (images, PDFs, thumbnails) go in `public/` and are referenced by root-relative paths like `/images/projects/terrawindow/cover.webp`.
2. **Descriptions** (titles, alt text, links, contributions, dates) go in `src/content/*.ts`.

Empty values render as visible dashed **"to be added"** labels — nothing is invented. Once you fill a field, the placeholder disappears automatically.

The approved source copy is kept in [`portfolio-brief.md`](portfolio-brief.md) (internal reference only).

---

## 1. Where files go

```text
public/
├─ favicon.svg
├─ cv/
│  └─ revo-jalandoni-cv.pdf              ← CV download (Contact section)
├─ og.png                                ← 1200×630 social share image (add later)
└─ images/
   ├─ about/
   │  ├─ revo-portrait.webp              ← Hero Fig. 01 (from Profile/other2.jpg)
   │  └─ revo-about-portrait.webp        ← About & Toolkit photo (cropped from Profile/Main profile.jpg)
   ├─ certificates/                       ← one WebP per certificate (shown in the gallery + lightbox)
   │  ├─ nasa-galactic-problem-solver.webp
   │  ├─ aws-polar-ui-ux-fundamentals.webp
   │  ├─ enovators-*.webp
   │  ├─ buildspace-2-0-speaker.webp
   │  ├─ cisco-introduction-to-modern-ai.webp
   │  └─ microsoft-*.webp
   ├─ projects/
   │  ├─ terrawindow/
   │  │  ├─ cover.webp
   │  │  ├─ 01-nasa-nominee.webp
   │  │  └─ 02-global-nominees.webp
   │  ├─ boho-haven/
   │  │  ├─ cover.webp
   │  │  ├─ 01-the-stay.webp
   │  │  └─ 02-gallery.webp
   │  ├─ mantika-check/
   │  │  ├─ cover.webp
   │  │  ├─ 01-dashboard.webp
   │  │  └─ 02-work-session.webp
   │  ├─ car-rental/
   │  │  ├─ cover.webp
   │  │  ├─ 01-rental-form.webp
   │  │  └─ 02-admin-login.webp
   │  └─ guessing-game/
   │     ├─ cover.webp                   ← "Guess The number." logo
   │     ├─ 01-pick-name.webp
   │     ├─ 02-level-1-win.webp
   │     ├─ 03-leaderboard.webp
   │     ├─ 04-badges.webp
   │     └─ 05-pick-name-mobile.webp
   ├─ experience/
   │  ├─ nescafe-campaign/nescafe-campaign.webp
   │  ├─ boho-haven/, tfiore/, pahayagang/      ← website screenshots
   │  ├─ enovassador/, startup-qa/, hosting/    ← leadership & community slides
   │  └─ scimatech/, technical-head/, broadway/ ← earlier leadership slides
   ├─ events/
   │  ├─ build-over-nights/, buildspace-2-0/, novas-launchpad/   ← featured event slides
   │  └─ fwdp-community-day/, comday/, agentic-football-cup/, founders-live/  ← inline "Photos" panels
   └─ stories/                              ← story gallery images (01.webp, 02.webp, … per set)
      ├─ pahayagang/ (4) · enovassador/ (16) · qa-tester/ (19) · hosting/ (17)
      ├─ scimatech/ (8) · technical-head/ (6) · broadway/ (10) · speaker/ (6)
      └─ fwdp/ (5) · comday/ (18) · agentic/ (12) · founders/ (16)          ← 137 images, 12 sets
```

Conventions:

- **lowercase-kebab-case only** — `novas-launchpad.webp`, not `Screenshot 2026-12-21 at 3.42.11 PM.png`.
- Number gallery shots `01-`, `02-`, … so order is controlled by filename.
- `cover.*` is the one image used on row hover previews; everything else is gallery. The open project sheet shows the cover first, then the gallery.
- Keep each image ideally **under 300–500 KB** (current set is WebP at quality 82, 22–160 KB each).
- **Check photos before publishing:** crop out other people's names, phone numbers, emails, and addresses (for example, the Car Rental System customer table was left out for this reason). The main experience/event slideshows keep only selected photos. **Story galleries intentionally include every image from each topic's Assets folder** (all 137, per the approved brief) — some therefore show event badges, pitch slides, or screens with other people's names. Alt text describes them visually and does not transcribe contact details; review the story galleries if a name or slide should be removed later.
- Every image needs an `alt` text string in the content file — that can't be guessed from the file itself.
- Image assets accept optional `fit: 'contain'` (keeps posters/graphics fully visible inside the 16:10 frame) and `position` (CSS `object-position` for cover crops, e.g. `'72% 35%'`). Project hover previews and galleries, slideshows, and story galleries all honor these.
- **Slideshows** are manual only (no autoplay). `Slideshow` renders Prev/Next buttons, a counter, `←`/`→` keys on the focused carousel, and touch swipe; it falls back to a single figure for one image.
- **Certificates** are shown as cards with a click-to-open lightbox. Keep one entry per real certificate (the duplicate Microsoft accessibility export was merged).
- **Story galleries** use `public/images/stories/<set>/01.webp, 02.webp, …` (all WebP, ~10 MB total) and render in `StoryGallery`: centered editorial column, 2 columns ≥`sm`, 1 column on mobile, uniform 16:10 frames, centered captions, odd last image centered at the same column width, and click-to-enlarge lightbox (Esc, `←`/`→`, focus trap, backdrop click, focus returns to the photo).

---

## 2. What to edit in `src/content/`

| I want to add… | Edit this file | Fields |
|---|---|---|
| Roles, email, portraits, CV, social URLs, full name | `site.ts` | `roles`, `email`, `portrait`, `aboutPortrait`, `cv`, `fullName`, `socials[].url` |
| Featured project details, links, images | `projects.ts` | `projects[]` → `contributions`, `contributionsNote`, `stackUsed`, `links`, `cover`, `gallery`, optional `features`, `achievement`, `competition` |
| More projects strip (name, link, note) | `projects.ts` | `moreProjects[]` → `name`, `meta`, `note`, `url` |
| Campaign copy, what I did, scope, skills, images | `experience.ts` | `campaignFeature` → `images[]` |
| Leadership & community roles, bullets, live links, photos | `experience.ts` | `experienceItems[]` → `period`, `role`, `org`, `context`, `badge`, `tone`, `points`, `note`, `links`, `images`, `storySlug` |
| Featured event details, photos, links | `events.ts` | `featuredEvents[]` → `points`, `images[]`, `location`, `badge`, `tone`, `links`, `storySlug` |
| "Also in the room" entries | `events.ts` | `otherEvents[]` → `dateLabel`, `role`, `note`, `url`, `linkLabel`, `links`, `images[]` (adds a **Photos** toggle), `storySlug` |
| Event & e:Novassador documentation links | `documentation.ts` | `documentationLinks.<slug-or-id>` → `{ label, url }[]` (shared by `experience.ts`, `events.ts`, and `stories.ts`) |
| Story articles, credits, takeaways, links | `stories.ts` | `stories[]` → `slug`, `kind`, `kicker`, `title`, `dateLabel`, `role`, `venue`, `summary`, `paragraphs`, `takeaways`, `quote`, `featuredStartups`, `tags`, `partnerGroups`, `people`, `links`, `images` |
| Story gallery alt text, captions, crops | `story-images.ts` | `storyGalleries.<set>` → entries `{ n, alt, caption?, fit?, position? }` (file becomes `NN.webp`) |
| Bio, values, education, toolkit groups, certifications | `about.ts` | `bio`, `values`, `education`, `toolkit`, `certifications` |
| Social share title/description | `index.html` + `site.ts` | add Open Graph/Twitter tags and `/og.png` |

### `site.ts` — basics

```ts
email: 'revojalandoni5@gmail.com',
portrait: {
  src: '/images/about/revo-portrait.webp',
  alt: '…',
  width: 1280,
  height: 853,
  position: '92% 50%',
},
aboutPortrait: {
  src: '/images/about/revo-about-portrait.webp',
  alt: '…',
  width: 640,
  height: 800,
  position: '50% 50%',
},
cv: '/cv/revo-jalandoni-cv.pdf',
socials: [
  { label: 'LinkedIn', url: 'https://www.linkedin.com/in/revo-jalandoni-768253287/' },
  { label: 'GitHub', url: 'https://github.com/revsj' },
  { label: 'Facebook', url: 'https://www.facebook.com/revss.thegreat' },
  { label: 'Instagram', url: 'https://www.instagram.com/rvo_jo/' },
  { label: 'TikTok', url: 'https://www.tiktok.com/@revsjr' },
],
```

- The Hero's primary CTA points to Projects. Contact contains the email, social links, and CV download; each social opens in a new tab.
- `roles` renders the role row in the Hero and also feeds the static SEO title/description in `index.html` (keep them in sync).
- The footer shows only © and Back to top — there is no framework credit line.
- A social row with an empty `url` shows "Link to be added"; with a URL it becomes an external link with a cursor label.
- `portrait` feeds Hero Fig. 01 (`revo-portrait.webp`, cropped at `92% 50%` inside the 4:5 frame). `aboutPortrait` feeds About & Toolkit (`revo-about-portrait.webp`, pre-cropped to 4:5 to remove the source letterbox bars and partial bystander, centered at `50% 50%`). Both use `<Portrait />`; if a portrait has no `src`, it falls back to the typographic **RJ** placeholder frame. The About section has no slideshow controls.
- The Hero figure keeps its “Fig. 01 — Revo Jalandoni” caption and handwritten note, with no decorative arrow. The About portrait keeps the “consistency over intensity” note and its arrow.
- The header theme toggle saves `light` or `dark` in local storage; `index.html` applies the saved theme before the app mounts. Dark mode swaps the existing Cream/Espresso and Sand/Charcoal surface and ink roles; Caramel, Sage, and cursor vermilion remain unchanged. Supported browsers reveal the selected mode with a 2.5-second circular wipe from the toggle; reduced-motion preferences disable the animation.
- Portfolio images, including portraits, story photos, certificates, project galleries, previews, and slideshows, follow the cursor on mouse hover and respond to touch drag. They ease back over 1.5 seconds; reduced-motion preferences disable the effect.
- Major section headings use a dashed cut line with a scissors mark. The custom cursor changes from a vermilion square to a vermilion vertical caret over selectable text. It stays disabled on touch and under reduced motion; inputs, textareas, and selects retain native cursor behavior.
- There is no availability/status pill in the Hero or footer; don't re-add one unless requested.
- **No phone number is published on the page.** The CV PDF currently contains one — review/replace it before publishing if you'd rather keep it out of the PDF too.
- **Location and local time are intentionally not shown** on the page (hero, mobile menu, footer). Don't re-add a location/time row; school, organization, and venue names stay as factual context.

### `projects.ts` — featured projects + more projects

```ts
{
  slug: 'terrawindow',
  index: '01',
  name: 'TERRAWINDOW',
  meta: 'NASA Space Apps · 2026 · Research prototype',
  // …
  contributions: ['Ideation', 'Planning', 'Data work'],
  contributionsNote: 'Development was handled by teammates.',
  stackUsed: [],                     // renders "Stack — to be confirmed" while empty
  links: [{ label: 'Live prototype', url: 'https://terrawindow.vercel.app/' }],
  cover: { src: '/images/projects/terrawindow/cover.webp', alt: '…' },
  gallery: [{ src: '/images/projects/terrawindow/01-nasa-nominee.webp', alt: '…', caption: '…' }],
}
```

- Empty `contributions`, `stackUsed`, `links`, and gallery each show their own dashed placeholder inside the open project sheet.
- Once a `cover` exists, hovering a project row shows the real image in the preview card (instead of the Espresso typographic card).
- Guessing Game uses the logo as `cover` and five supplied screenshots as its gallery. Use `position` to keep the mobile portrait screenshot's name form readable in the 16:10 frame.
- `moreProjects` renders in the compact strip under the featured list; entries with a `url` show a **Visit ↗** link, otherwise a "Link to be added" placeholder.
- Don't rename `slug` casually — slugs are `#work/<slug>` deep links (for example `#work/terrawindow`).

### `experience.ts` — featured campaign + Leadership & community

- Section 02 is **Leadership & community** (nav label "Leadership", anchor remains `#experience`).
- `campaignFeature` is the large Sand card at the top of section 02 (NESCAFÉ Ready-to-Drink × Hey Roomie, Project Lead — UGC Campaign). The header shows `period` + `badge` only; there is no separate `type` field. The quote keeps the “led the UGC contest” claim, so `whatDid[1]` covers only the mechanics, publicity material, and caption to avoid repeating it.
- `experienceItems` is one flat list ordered newest to oldest: e:Novassador, Nova's Launchpad QA Judge, the AWSUP host role, Boho Haven, the Cisco cadet entry, T'Fiore, Pahayagang Palanyag, Broadway Production, Technical Head, and Scimatech. There are no Web development / Earlier leadership subgroup headers.
- Nova's Launchpad and AWSUP Host are concise role rows here; the full bullets, photos, and canonical story live in Events (`novas-launchpad-2026`, `build-over-nights`). Both rows include a "See event ↓" anchor. Section 03 is the single detailed event entry to avoid duplicating the same bullets in both sections.
- An item uses either `points[]` (bullet list) or a compact `note` (earlier leadership). `links[]` adds buttons; a `#...` link renders as an in-page anchor, anything else opens in a new tab. e:Novassador, AWSUP Host, and Nova's Launchpad QA Judge pull their documentation links from `documentation.ts`.
- Adding `images[]` places a slideshow beside the entry (16:10, `fit: 'contain'` for posters/graphics).
- `storySlug` (on `campaignFeature` and each item) adds the **Read the story** button that opens `#story/<slug>`. Keep it equal to the story's `slug` in `stories.ts`.
- `badge` + `tone` (`official`, `neutral`, `sage`, `incoming`, `onDark`) control the badge style (`incoming` is currently unused but available for future roles).

### `events.ts` — featured + "also in the room"

```ts
export const featuredEvents: EventItem[] = [
  {
    id: 'build-over-nights',
    dateLabel: 'OCT 3–4, 2026',
    name: 'AWS Build Over Nights: Build x Kiro Quick Overnights',
    badge: 'Host',
    tone: 'official',
    points: ['…'],
    images: [
      { src: '/images/events/build-over-nights/01-open-arms.webp', alt: '…', caption: 'Main stage' },
      // …
    ],
  },
]

export const otherEvents: EventStub[] = [
  {
    name: 'KiroVerse Workshop',
    dateLabel: 'JUN 19, 2026',
    role: 'Participant',
    note: 'Created the promo and engagement video',
    url: 'https://www.facebook.com/share/r/1JpnPNAzJE/',
    linkLabel: 'Promo reel',
  },
]
```

- Featured event photos render as a slideshow beside the bullets (16:10; use `fit: 'contain'` for posters/graphics).
- `links[]` adds external documentation buttons: a **Documentation** row of chips on featured events and a compact **Documentation** line on "Also in the room" rows. Those same links render in the matching story overlays. Shared URL groups live in `documentation.ts` so the Experience/Event/Story copies can't drift.
- Adding `url` + `linkLabel` to an `otherEvents` entry adds an extra external link (KiroVerse is link-only). Adding `images[]` adds a **Photos (NN)** toggle that expands a slideshow inline under that row.
- `storySlug` adds the story trigger: a **Read the story** button on featured events, and an inline **Read story** link on "Also in the room" rows (KiroVerse is text-only with a promo reel link).
- The supplied Founders Live Facebook URL is the same post as Student Community Day; update `documentationLinks['founders-live-manila']` if a distinct post replaces it.
- Keep captions free of other people's names and don't add metrics or dates that aren't verified.

### `stories.ts` + `story-images.ts` — story overlays

- `stories` is ordered (9 Leadership & community stories, then 8 Event stories — 17 unique stories). The order drives the "Story NN / 17" counter and the Previous / Next story buttons; the list wraps around at both ends.
- `STORY_ALIASES` in `stories.ts` maps legacy deep links for merged duplicates: `nova-launchpad-qa` → `novas-launchpad-2026` and `awsup-host` → `build-over-nights`. `resolveStorySlug()` handles direct `#story/<old-slug>` visits; no new links should use the aliases.
- Required fields: `slug`, `kind` (`'experience' | 'event'`), `kicker`, `title`, `dateLabel`, `role`, `summary`, `paragraphs[]`, `images[]`. Optional: `venue`, `takeaways[]`, `quote` (`{ text, attribution? }`), `featuredStartups[]`, `tags[]`, `partnerGroups[]` (`{ label?, items[] }`), `people[]` (`{ name, role? }`), `links[]`.
- `kicker` is the short topic label above the title (e.g. "Web development", "Hosting"). The sticky header already shows the entry kind ("Leadership & community" or "Event"), so don't repeat it in the kicker.
- `partnerGroups` and `people` render as the **With thanks to** credits block. Partner communities are listed in `partnerGroups`; approved individual names go in `people` with roles only when supplied. Do not add names that aren't approved.
- `featuredStartups` renders a highlighted box with the disclaimer "These startups belong to their founders — my role was judging and testing only" (used by Nova's Launchpad stories).
- `storyGalleries` in `story-images.ts` builds `images[]` from numbered WebPs with a small `gallery(set, entries)` helper. Each Assets folder feeds one canonical story; `qa-tester` → `novas-launchpad-2026` and `hosting` → `build-over-nights` (the old QA/host story slugs remain aliases for deep links).
- Stories with no Assets folder are text-only: `cisco-cadet` and `kirovers-workshop` (`images: []`, no gallery section; KiroVerse links to its promo reel).
- `StoryLink` renders `#story/<slug>` anchors. Normal click opens the overlay and pushes a history entry; Ctrl/Cmd/Shift/middle click follows the URL (works in a new tab). Closing uses `history.back()` when the overlay was opened from the page (restores scroll + focus) or `replaceState` for direct deep links. Prev/Next swaps the hash in place with `replaceState`.
- `StoryReader` locks body scroll, traps focus inside the overlay (Esc closes), and ignores Esc/Tab while the photo lightbox (`[data-story-lightbox]`) is open. Keep new story UI above the grain layer (`body::after` is `z-70`; reader is `z-[75]`, lightbox `z-[95]`, custom cursor `z-10000`).

### `about.ts` — bio, toolkit, certifications

- The About portrait comes from `site.aboutPortrait` via `<Portrait image={site.aboutPortrait} />` (separate from Hero Fig. 01's `site.portrait`); there is no About slideshow or counter bar.
- `bio[0]` covers freelance and volunteer website work and its tools; `bio[1]` covers interest in student opportunities and real-world technology use. The hero subline is not repeated as an About quote. Education facts live once in `education` — don't repeat degree, school, or graduation dates in the bio.
- `toolkit` has three groups: **Built With**, **Learning & Familiar With**, and **Leadership & Community**. Built With is the larger first panel; panels stack on mobile. Each group uses the same numbered marker and list spacing. The Toolkit heading is an `h2`; group headings are `h3`s. Do not add a level-of-exposure note or a secondary caption under Built With.
- `certifications` renders the **Certifications & recognition** gallery below the toolkit, grouped by issuer: NASA Space Apps Challenge, AWS Learning Club Polar, AWS User Group e:Novators Philippines (4), Cisco Networking Academy, and Microsoft Learn (11). The issuer list is not repeated in the section header. Each item is `{ title, date?, image }` — the 16:10 thumbnail opens the lightbox, which uses the same image at full size plus the issuer, title, and date. Keep dates only when verified from the certificate itself.

---

## 3. Still-pending checklist

- [ ] **Guessing Game screenshots:** the 6 supplied images are in use (logo cover + 5 gallery screenshots); review the visible browser/phone chrome, taskbar, localhost URL, and leaderboard usernames if any should be cropped or swapped later.
- [ ] **TERRAWINDOW & Mantika Check:** confirm the tech stack each used (currently "Stack — to be confirmed"); optional repo/Devpost links.
- [ ] **Car Rental System:** repo or demo link (currently "Repo / live links — to be added").
- [ ] **"Also in the room":** exact dates for AWS Student Community Day Mega Manila 2026 and Founders Live in Manila (both currently labeled 2026; the Agentic Football Cup is June 12, 2026 from its poster); a distinct Founders Live Facebook post if the supplied ComDay URL wasn't intended; add any further per-event documentation links to `documentation.ts`.
- [ ] **Story galleries:** all 137 images from the Assets folders are included by design (including badges and pitch slides). Review `#story/enovassador`, `#story/novas-launchpad-2026`, `#story/aws-student-community-day`, `#story/founders-live-manila`, and the other galleries if any visible name should be blurred or removed later; alt text stays descriptive and never transcribes contact details.
- [ ] **Story text-only entries:** add photos to `cisco-cadet` and `kirovers-workshop` if assets become available (currently rendered without a gallery section).
- [ ] **CV:** the current `public/cv/revo-jalandoni-cv.pdf` includes a phone number — replace with a phone-free version if desired.
- [ ] **Canonical + Open Graph / Twitter tags + `/og.png`** in `index.html` (canonical needs the production domain; hash overlays stay UI states, not separate indexable pages).
- [ ] **Later phase:** dark theme toggle.
