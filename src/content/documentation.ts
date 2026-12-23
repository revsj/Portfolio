import type { ProjectLink } from './types'

/** External posts, reels, and videos documenting each event or role. */
const buildOverNights: ProjectLink[] = [
  { label: 'Facebook post', url: 'https://www.facebook.com/share/p/154edTwhzxK/' },
  { label: 'Instagram reel', url: 'https://www.instagram.com/reel/DeRQDMNKejX/' },
  { label: 'TikTok video', url: 'https://www.tiktok.com/@revsjr/video/7694598904188325172' },
]

const novasLaunchpad: ProjectLink[] = [
  { label: 'Facebook post', url: 'https://www.facebook.com/share/p/1BtpNNHLAc/' },
  { label: 'Instagram reel', url: 'https://www.instagram.com/reel/DhAOVQpq_yG/' },
  { label: 'TikTok video', url: 'https://www.tiktok.com/@revsjr/video/7719825070574816519' },
]

const communityDay: ProjectLink[] = [
  { label: 'Facebook post', url: 'https://www.facebook.com/share/p/1GTtkH8fNZ/' },
  { label: 'Instagram reel 1', url: 'https://www.instagram.com/reel/DdOmKSEqLxb/' },
  { label: 'Instagram reel 2', url: 'https://www.instagram.com/reel/DdPNFxGKXs2/' },
]

export const documentationLinks = {
  enovassador: [
    { label: 'TikTok video', url: 'https://www.tiktok.com/@revsjr/video/7646415242511076629' },
  ],
  'awsup-host': buildOverNights,
  'build-over-nights': buildOverNights,
  'buildspace-2-0': [
    { label: 'Facebook post', url: 'https://www.facebook.com/share/p/1LAEd9FeeX/' },
  ],
  'nova-launchpad-qa': novasLaunchpad,
  'novas-launchpad-2026': novasLaunchpad,
  'aws-student-community-day': communityDay,
  'agentic-football-cup': [
    { label: 'Facebook post', url: 'https://www.facebook.com/share/p/1DGFy5VEwC/' },
    { label: 'Instagram reel', url: 'https://www.instagram.com/reel/DZm5kgwKZ_z/' },
    { label: 'TikTok video', url: 'https://www.tiktok.com/@revsjr/video/7651565506624834837' },
  ],
  'founders-live-manila': [
    { label: 'Facebook post', url: 'https://www.facebook.com/share/p/1GTtkH8fNZ/' },
  ],
} satisfies Record<string, ProjectLink[]>
