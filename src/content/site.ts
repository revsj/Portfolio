export type SocialLink = {
  label: string
  /** Leave empty until the URL is known — the UI shows it as "soon" instead of a dead link */
  url: string
}

export const site = {
  name: 'Revo Jalandoni',
  fullName: 'Revo Marcial Jalandoni',
  wordmark: 'Revo Jalandoni',
  roles: ['Aspiring technologist', 'Front-end developer', 'Community builder', 'Content Creator'],
  hero: {
    subline: 'Creating opportunities that help people move forward.',
  },
  motto: ['Show up', 'Build things', 'Bring people together', 'Keep growing'],
  email: 'revojalandoni5@gmail.com',
  portrait: {
    src: '/images/about/revo-portrait.webp',
    alt: 'Revo Jalandoni in a dark button-down shirt and tie with his arms crossed, looking to the side against brown acoustic wall panels.',
    width: 1280,
    height: 853,
    position: '92% 50%',
  },
  aboutPortrait: {
    src: '/images/about/revo-about-portrait.webp',
    alt: 'Revo Jalandoni smiling in a dark button-down shirt and tie, holding a microphone and raising a sheet of paper while speaking in front of a glass door with blinds.',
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
  ] as SocialLink[],
  seo: {
    title:
      'Revo Jalandoni — Aspiring technologist, front-end developer, community builder & content creator',
    description:
      'Explore Revo Marcial Jalandoni’s web projects, community leadership, events, and work as a BSIT student.',
  },
} as const

export const NAV_ITEMS = [
  { id: 'work', label: 'Projects' },
  { id: 'experience', label: 'Leadership' },
  { id: 'events', label: 'Events' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
] as const

export const SECTION_IDS = NAV_ITEMS.map((item) => item.id)
