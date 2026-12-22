export type SocialLink = {
  label: string
  /** Leave empty until the URL is known — the UI shows it as "soon" instead of a dead link */
  url: string
}

export const site = {
  name: 'Revo Jalandoni',
  fullName: 'Revo Marcial Jalandoni',
  wordmark: 'Revo Jalandoni',
  role: 'Aspiring technologist, front-end developer & community builder',
  roles: ['Aspiring technologist', 'Front-end developer', 'Community builder'],
  positioning:
    'Building with technology, growing through community, and creating opportunities that help people move forward.',
  hero: {
    lines: ['Building with', 'technology,', 'growing through'],
    accentWord: 'community',
    subline: 'Creating opportunities that help people move forward.',
  },
  motto: ['Show up', 'Build things', 'Bring people together', 'Keep growing'],
  location: 'Parañaque, Philippines',
  locationShort: 'Parañaque, PH',
  timezone: 'Asia/Manila',
  timezoneLabel: 'GMT+8',
  status: 'Open to collaborations',
  email: 'revojalandoni5@gmail.com',
  portrait: '/portrait.webp',
  cv: '/cv/revo-jalandoni-cv.pdf',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/revo-jalandoni-768253287/' },
    { label: 'GitHub', url: 'https://github.com/revsj' },
  ] as SocialLink[],
  seo: {
    title: 'Revo Jalandoni — Aspiring technologist, front-end developer & community builder',
    description:
      'Portfolio of Revo Marcial Jalandoni — BSIT student, front-end developer, and community builder from Parañaque, Philippines. Projects, leadership, events, and creative work.',
  },
} as const

export const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'events', label: 'Events' },
  { id: 'creative', label: 'Creative' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const

export const SECTION_IDS = NAV_ITEMS.map((item) => item.id)
