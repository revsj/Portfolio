import type { MoreProject, Project } from './types'

/**
 * Only facts from Revo's own brief and verified live sites are written here.
 * Empty arrays / missing covers are omitted from the visitor-facing UI.
 */
export const projects: Project[] = [
  {
    slug: 'terrawindow',
    index: '01',
    name: 'TERRAWINDOW',
    meta: 'NASA Space Apps · 2026 · Research prototype',
    tagline:
      'An evidence-based research prototype for finding Earth analog sites and comparing lunar and Martian terrain.',
    summary:
      'TERRAWINDOW is an evidence-based research prototype that helps researchers identify potential Earth analog locations, compare planetary terrain characteristics, and explore possible rehearsal windows for future lunar and Martian missions. Built by team Supernobai for the 2026 NASA Space Apps Challenge, it was selected as a Global Nominee. The public site is a frontend demonstration with illustrative data, not a validated survey tool.',
    achievement: 'NASA Space Apps Challenge 2026 — Global Nominee (Team Supernobai)',
    focus: ['Space technology', 'Geospatial data', 'Data visualization', 'Research & analysis'],
    contributions: ['Ideation', 'Planning', 'Data work'],
    contributionsNote: 'Development was handled by teammates.',
    teamMembers: [
      'John Ray Cacananta',
      'Franco Patrick Perez',
      'Gabriel John Solomon',
      'Alvin Dellomas',
      'James Fontanilla',
    ],
    stackUsed: [],
    links: [{ label: 'Live prototype', url: 'https://terrawindow.vercel.app/' }],
    cover: {
      src: '/images/projects/terrawindow/cover.webp',
      alt: "TERRAWINDOW home page — a dark interface headed 'Find the Earth. Test for the Moon.' beside a terrain cross-section chart showing lunar reference, comparison window, and Earth analog layers.",
    },
    gallery: [
      {
        src: '/images/projects/terrawindow/01-nasa-nominee.webp',
        alt: "TERRAWINDOW title slide — the prototype's home page above a banner reading 'TERRAWINDOW | Team Supernobai — NASA Space Apps Challenge Global Nominee'.",
        caption: 'Team Supernobai — Global Nominee',
      },
      {
        src: '/images/projects/terrawindow/02-global-nominees.webp',
        alt: "NASA Space Apps Challenge Global Nominees results page with the team Supernobai card highlighted.",
        caption: 'NASA Space Apps Global Nominees listing',
      },
    ],
  },
  {
    slug: 'guessing-game',
    index: '02',
    name: 'Guessing Game 3.0',
    meta: 'Personal project · 2026 · React',
    tagline:
      'A quick, engaging mental break from doomscrolling — with levels, leaderboards, and unlockable badges.',
    summary:
      'Guessing Game 3.0 is a redesigned, React-based version of my 2025 number-guessing game, built to give users a quick, engaging mental break from endless doomscrolling. It explores UI/UX, database integration, accessibility, and AI-assisted development via OpenCode.',
    focus: [
      'Front-end development',
      'UI/UX',
      'Database integration',
      'Accessibility',
      'AI-assisted development',
    ],
    features: [
      'Three difficulty levels',
      'Custom usernames',
      'Per-level leaderboards to challenge friends',
      'Unlockable badges',
      'Win celebrations',
    ],
    contributions: [
      'UI/UX design and build',
      'Database integration with Supabase',
      'Accessibility exploration',
      'AI-assisted development via OpenCode',
    ],
    stackUsed: ['React', 'Vite', 'Tailwind CSS', 'Supabase', 'Vercel'],
    links: [{ label: 'Live app', url: 'https://guessing-game-kappa-orcin.vercel.app/' }],
    cover: {
      src: '/images/projects/guessing-game/cover.webp',
      alt: 'Guessing Game 3.0 logo — a yellow cartoon character with a question mark beside the words “Guess The number.” on a dark background.',
    },
    gallery: [
      {
        src: '/images/projects/guessing-game/01-pick-name.webp',
        alt: 'Guessing Game name-entry screen — a dark page headed “Pick a name” with a username field, helper text, and a yellow “Save name” button.',
        caption: 'Pick a name',
      },
      {
        src: '/images/projects/guessing-game/02-level-1-win.webp',
        alt: 'Guessing Game win screen — Level 1 with the number 30 displayed above “Near perfect. You got it in 4 guesses.”, new badges listed, and Next level and Play again buttons.',
        caption: 'Level 1 cleared — near perfect',
      },
      {
        src: '/images/projects/guessing-game/03-leaderboard.webp',
        alt: 'Guessing Game leaderboard — Level 1 selected beside Level 2 and Level 3 tabs, with a ranked list of players, guess counts, and dates.',
        caption: 'Leaderboard',
        position: '50% 45%',
      },
      {
        src: '/images/projects/guessing-game/04-badges.webp',
        alt: 'Guessing Game badges screen — First win and Top 10 marked Earned, with Sharp, Near perfect, Lucky guess, Hard mode cleared, and All levels cleared marked Locked.',
        caption: 'Badges — earned and locked',
      },
      {
        src: '/images/projects/guessing-game/05-pick-name-mobile.webp',
        alt: 'Mobile layout of the Guessing Game name-entry screen with a “Pick a name” form, username field, helper text, and a yellow “Save name” button.',
        caption: 'Mobile name entry',
        position: '50% 52%',
      },
    ],
  },
  {
    slug: 'boho-haven',
    index: '03',
    name: 'Boho Haven',
    meta: 'Freelance · Tagaytay condo rental · 2026',
    tagline:
      'A responsive website for a Tagaytay condo rental, built to strengthen the business’s digital presence.',
    summary:
      'Designed and developed a responsive website for Boho Haven, a Tagaytay condo rental, using React, Vite, and Tailwind CSS v4. The site features a transparent navigation overlay, a hero section, and an image gallery with a lightbox and zoom controls.',
    focus: ['Web design', 'Front-end development', 'Responsive layout', 'Image gallery UX'],
    features: [
      'Transparent navigation overlay',
      'Full-screen hero section',
      'Image gallery with lightbox and zoom controls',
      'Responsive layout for mobile and desktop',
    ],
    contributions: [
      'Designed and developed the site from scratch',
      'Built the transparent navigation overlay and hero section',
      'Implemented the gallery lightbox with zoom controls',
    ],
    stackUsed: ['React', 'Vite', 'Tailwind CSS v4', 'Vercel'],
    links: [{ label: 'Live site', url: 'https://boho-haven.vercel.app' }],
    cover: {
      src: '/images/projects/boho-haven/cover.webp',
      alt: "Boho Haven home page — a full-screen view of Taal Lake and volcano at dusk behind the headline 'Open the curtain and the lake is already there' and a transparent navigation bar.",
    },
    gallery: [
      {
        src: '/images/projects/boho-haven/01-the-stay.webp',
        alt: "Boho Haven 'The stay' section — a description of the Tagaytay condo beside a 'What to expect?' list covering guests, beds, view, kitchen, wifi, and welcome gift.",
        caption: 'The stay section',
      },
      {
        src: '/images/projects/boho-haven/02-gallery.webp',
        alt: 'Boho Haven photo gallery with labeled image cards for the bedroom, window view, building lobby, entertainment area, kitchen, and billiard room.',
        caption: 'Photo gallery with labeled cards',
      },
    ],
  },
  {
    slug: 'mantika-check',
    index: '04',
    name: 'Mantika Check',
    meta: 'PJDSC 2026 · Trace the Pattern, Target the Cure',
    tagline: 'A forecast-driven fuzzy decision support system for frying-oil safety.',
    summary:
      'Mantika Check is a forecast-driven fuzzy decision support system — an idea for an AI-powered mobile app that helps street-food vendors assess the condition of their cooking oil. It was the team INNOV entry for the Philippine Junior Data Science Challenge (PJDSC) 2026, themed “Trace the Pattern, Target the Cure.” We did not reach the Top 10 finalists, and the team’s work was part of an article published by the University of the Philippines.',
    competition: 'PJDSC 2026 — Trace the Pattern, Target the Cure (Team INNOV)',
    focus: ['Data science', 'Fuzzy decision systems', 'AI-assisted analysis', 'Food safety', 'Public health'],
    contributions: ['Ideation', 'Planning', 'Data work'],
    contributionsNote: 'Development was handled by teammates.',
    teamMembers: ['Gabriel John Solomon', 'Alvin Dellomas', 'John Ray Cacananta'],
    stackUsed: [],
    links: [{ label: 'Live app', url: 'https://mantika-check.vercel.app/app' }],
    cover: {
      src: '/images/projects/mantika-check/cover.webp',
      alt: "Mantika Check dashboard for a batch of frying oil showing 'Monitor Closely' status, usage forecast, contributing factors, and next-step guidance for a street-food vendor.",
    },
    gallery: [
      {
        src: '/images/projects/mantika-check/01-dashboard.webp',
        alt: 'Lower half of the Mantika Check dashboard with frying hours per day, sessions by heat level, food categories, guidance, and oil actions.',
        caption: 'Dashboard forecast, guidance, and oil actions',
      },
      {
        src: '/images/projects/mantika-check/02-work-session.webp',
        alt: "A laptop screen at a PJDSC work session showing the Mantika Check explainer: 'How MANTIKA CHECK works — A phone app that helps street-food vendors decide when to change their frying oil.'",
        caption: 'Explaining how Mantika Check works',
      },
    ],
  },
  {
    slug: 'car-rental',
    index: '05',
    name: 'Car Rental System',
    meta: 'Desktop app · C# · Microsoft Access · May 2026',
    tagline: 'A Windows Forms app for managing vehicle rentals, customer records, and car availability.',
    summary:
      'Designed and developed a desktop-based Windows Forms application in C# with a Microsoft Access database to automate and simplify the management of vehicle rental transactions, customer records, and car availability.',
    focus: ['Desktop development', 'Database design', 'CRUD workflows', 'Windows Forms'],
    features: [
      'Customer records management',
      'Car availability tracking',
      'Vehicle rental transaction management',
    ],
    contributions: [
      'Designed and developed the desktop application',
      'Built the Windows Forms interface and Microsoft Access database',
    ],
    stackUsed: ['C#', 'Windows Forms', 'Microsoft Access'],
    links: [],
    cover: {
      src: '/images/projects/car-rental/cover.webp',
      alt: "Car Rental System title screen inside Visual Studio with Customer and Admin buttons beside the system's car logo.",
    },
    gallery: [
      {
        src: '/images/projects/car-rental/01-rental-form.webp',
        alt: "Car Rental System rental form headed 'Rent your perfect ride today' with customer detail fields, a vehicle availability table, and a preview of the selected Toyota Camry.",
        caption: 'Rental form with live vehicle table',
      },
      {
        src: '/images/projects/car-rental/02-admin-login.webp',
        alt: "Car Rental System admin login window with username and password fields above a 'Logging in as Admin' screen.",
        caption: 'Admin login',
      },
    ],
  },
]

export const PROJECT_SLUGS = projects.map((project) => project.slug)

/** Additional live builds shown in the compact strip below the featured list. */
export const moreProjects: MoreProject[] = [
  {
    name: 'ThrifTeens6',
    meta: 'Thrift e-commerce site · Team lead · Apr 2023',
    note: 'Highest score in the group',
    url: 'https://thrifteens6.vercel.app/',
  },
  {
    name: 'To-Do List',
    meta: 'React JS · Bootstrap · Aug 2025',
    note: 'Local storage with JSON parsing',
    url: 'https://yourto-do-list.vercel.app/',
  },
  {
    name: 'Stopwatch',
    meta: 'HTML · CSS · JavaScript · Aug 2025',
    url: 'https://stopwatch-alpha-jet.vercel.app/',
  },
]
