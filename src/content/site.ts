export type SocialLink = {
  label: string
  /** Leave empty until the URL is known — the UI shows it as "soon" instead of a dead link */
  url: string
}

export const site = {
  name: 'Revo Jalandoni',
  fullName: 'Revo Marcial Jalandoni',
  wordmark: 'Revo Jalandoni',
  role: 'Aspiring technologist, front-end developer, community builder & content creator',
  roles: ['Aspiring technologist', 'Front-end developer', 'Community builder', 'Content Creator'],
  positioning:
    'Building with technology, growing through community, and creating opportunities that help people move forward.',
  hero: {
    lines: ['Building with', 'technology,', 'growing through'],
    accentWord: 'community',
    subline: 'Creating opportunities that help people move forward.',
  },
  motto: ['Show up', 'Build things', 'Bring people together', 'Keep growing'],
  email: 'revojalandoni5@gmail.com',
  portrait: '/images/about/revo-portrait.webp',
  cv: '/cv/revo-jalandoni-cv.pdf',
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/revo-jalandoni-768253287/' },
    { label: 'GitHub', url: 'https://github.com/revsj' },
    { label: 'Facebook', url: 'https://www.facebook.com/revss.thegreat' },
    { label: 'Instagram', url: 'https://www.instagram.com/rvo_jo/' },
    { label: 'TikTok', url: 'https://www.tiktok.com/@revsjr' },
  ] as SocialLink[],
  seo: {
    title:
      'Revo Jalandoni — Aspiring technologist, front-end developer, community builder & content creator',
    description:
      'Portfolio of Revo Marcial Jalandoni — BSIT student, front-end developer, content creator, and community builder. Projects, leadership, and events.',
  },
} as const

export const NAV_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Leadership' },
  { id: 'events', label: 'Events' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const

export const SECTION_IDS = NAV_ITEMS.map((item) => item.id)
