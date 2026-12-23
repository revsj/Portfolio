export type BadgeTone = 'official' | 'incoming' | 'neutral' | 'sage' | 'onDark'

export type ImageAsset = {
  src: string
  alt: string
  caption?: string
  /** "contain" keeps full artwork visible inside the frame (posters, graphics, portraits) */
  fit?: 'cover' | 'contain'
  /** CSS object-position for cover crops, e.g. "50% 30%" */
  position?: string
}

export type ProjectLink = {
  label: string
  url: string
}

export type Project = {
  slug: string
  index: string
  name: string
  /** Row metadata: competition, affiliation, or stack — factual only */
  meta: string
  tagline: string
  summary: string
  achievement?: string
  competition?: string
  focus: string[]
  features?: string[]
  /** What Revo personally contributed — kept separate from team development */
  contributions: string[]
  /** Optional honest note, e.g. when teammates handled development */
  contributionsNote?: string
  /** Only technologies confirmed as used in this project */
  stackUsed: string[]
  links: ProjectLink[]
  cover?: ImageAsset
  gallery: ImageAsset[]
}

export type MoreProject = {
  name: string
  meta: string
  note?: string
  url?: string
}

export type ExperienceItem = {
  id: string
  period: string
  org: string
  role: string
  /** e.g. "Freelance · Remote" */
  context?: string
  badge?: string
  tone?: BadgeTone
  points: string[]
  /** Compact entries (earlier leadership) show a single supporting line instead */
  note?: string
  links?: ProjectLink[]
  /** Photos shown as a slideshow beside the entry */
  images?: ImageAsset[]
  /** Opens the full story overlay at `#story/<slug>` */
  storySlug?: string
}

export type CampaignFeature = {
  id: string
  period: string
  org: string
  role: string
  badge: string
  tone: BadgeTone
  type: string
  about: string
  quote: string
  whatDid: string[]
  scope: string
  skills: string[]
  images?: ImageAsset[]
  /** Opens the full story overlay at `#story/<slug>` */
  storySlug?: string
}

export type EventItem = {
  id: string
  dateLabel: string
  name: string
  location?: string
  badge?: string
  tone?: BadgeTone
  points: string[]
  /** External documentation links (posts, reels, videos) */
  links?: ProjectLink[]
  images?: ImageAsset[]
  /** Opens the full story overlay at `#story/<slug>` */
  storySlug?: string
}

export type EventStub = {
  name: string
  dateLabel?: string
  role?: string
  note?: string
  url?: string
  linkLabel?: string
  /** External documentation links (posts, reels, videos) */
  links?: ProjectLink[]
  /** Optional photo set — expands inline as a slideshow */
  images?: ImageAsset[]
  /** Opens the full story overlay at `#story/<slug>` */
  storySlug?: string
}

export type CreativeItem = {
  id: string
  index: string
  category: string
  title: string
  platform?: string
  /** Link text when a URL is present; falls back to platform, then "View" */
  linkLabel?: string
  url?: string
  note?: string
  /** Optional 16:9 thumbnail shown at the top of the tile */
  thumbnail?: ImageAsset
}

export type ToolkitGroup = {
  label: string
  note?: string
  rows: { label?: string; items: string[] }[]
}

export type Certification = {
  title: string
  date?: string
  image: ImageAsset
}

export type CertificationGroup = {
  source: string
  items: Certification[]
}

export type StoryPerson = {
  name: string
  role?: string
}

export type StoryPartnerGroup = {
  label?: string
  items: string[]
}

/** Full article shown in the deep-linked reading overlay (`#story/<slug>`) */
export type Story = {
  slug: string
  kind: 'experience' | 'event'
  /** Short uppercase label above the title, e.g. "Leadership & community · Web development" */
  kicker: string
  title: string
  dateLabel?: string
  role?: string
  venue?: string
  summary: string
  paragraphs: string[]
  takeaways?: string[]
  quote?: { text: string; attribution?: string }
  featuredStartups?: string[]
  tags?: string[]
  partnerGroups?: StoryPartnerGroup[]
  people?: StoryPerson[]
  links?: ProjectLink[]
  images: ImageAsset[]
}
