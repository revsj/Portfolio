import type { CampaignFeature, ExperienceGroup } from './types'

/**
 * Featured campaign plus grouped roles. Volunteer event roles live in events.ts.
 * Only facts supplied in Revo's brief are written here.
 */
export const campaignFeature: CampaignFeature = {
  id: 'nescafe-campaign',
  period: 'November – December 2026',
  org: 'NESCAFÉ Ready-to-Drink × Hey Roomie · AWS User Group e:Novators PH',
  role: 'Project Lead — UGC Campaign',
  badge: 'Campaign — Paid partnership',
  tone: 'sage',
  type: 'Paid brand partnership',
  about:
    'e:Novators PH partnered with Hey Roomie on a campaign for Nescafé Ready-to-Drink, connecting the brand with student and tech communities through creator content and community engagement.',
  quote: 'I led the user-generated content (UGC) contest and pitched the concept “Code your break with Nescafé.”',
  whatDid: [
    'Developed the campaign concept around the everyday break of students and builders.',
    'Led the UGC contest, including mechanics, publicity material, and caption.',
    'Served as e:Novators’ authorized representative and signed the partnership agreement.',
    'Planned an on-ground activation at re<Wind 2026 with a raffle and product-as-prop content.',
    'Created a shareable campaign guide to help other e:Novators offices take part.',
  ],
  scope:
    'UGC contest and amplification of a KOL post featuring Nadine Lustre.',
  skills: [
    'Project leadership',
    'Campaign planning',
    'Content strategy',
    'Community engagement',
    'Partnership coordination',
  ],
  image: {
    src: '/images/experience/nescafe-campaign/nescafe-campaign.webp',
    alt: 'Revo Jalandoni speaking into a microphone on stage in front of a slide reading “Campaign concept: Code Your Break with Nescafé”, with the AWS User Group e:Novators PH and Hey Roomie logos.',
  },
}

export const experienceGroups: ExperienceGroup[] = [
  {
    id: 'web-development',
    label: 'Web development',
    note: 'Freelance & volunteer builds',
    items: [
      {
        id: 'boho-haven',
        period: 'Aug – Nov 2026',
        org: 'Boho Haven',
        role: 'Web Developer',
        context: 'Freelance · Remote · React, Vite & Tailwind CSS v4',
        badge: 'Freelance',
        tone: 'neutral',
        points: [
          'Designed and developed a responsive website for Boho Haven, a Tagaytay condo rental, to strengthen the business’s digital presence.',
          'Built a transparent navigation overlay, hero section, and an image gallery with a lightbox and zoom controls.',
        ],
        links: [{ label: 'Live site', url: 'https://boho-haven.vercel.app' }],
      },
      {
        id: 'tfiore',
        period: 'May – Jun 2025',
        org: 'T’Fiore Bouquet Business',
        role: 'Web Developer',
        context: 'Freelance · Remote',
        badge: 'Freelance',
        tone: 'neutral',
        points: [
          'Developed a website for a small bouquet business to establish and strengthen its online presence.',
          'Designed and built a platform showcasing the business’s handcrafted bouquet products, giving customers an accessible way to explore its offerings and learn about the brand.',
        ],
        links: [{ label: 'Live site', url: 'https://t-fiorebouquetshop.vercel.app/' }],
      },
      {
        id: 'pahayagang-palanyag',
        period: 'Apr – Jun 2025',
        org: 'Pahayagang Palanyag',
        role: 'Web Developer',
        context: 'Volunteer · Remote · HTML & Tailwind CSS',
        badge: 'Volunteer',
        tone: 'neutral',
        points: [
          'Contributed to the development and maintenance of the organization’s online platform, which shares community stories and amplifies the voices of Parañaqueños.',
          'Helped build and improve website features, layout, and overall user experience.',
        ],
        links: [{ label: 'Live site', url: 'https://pahayagang-palanyag2.vercel.app/' }],
      },
    ],
  },
  {
    id: 'leadership-community',
    label: 'Leadership & community',
    items: [
      {
        id: 'enovassador',
        period: 'May 2026 – Dec 2026',
        org: 'AWS User Group e:Novators Philippines',
        role: 'e:Novassador (Ambassador)',
        context: 'Volunteer · Remote',
        badge: 'Official',
        tone: 'official',
        points: [
          'Represented Universal College of Parañaque in the AWS User Group e:Novators Philippines community.',
          'Ranked Top 3 among e:Novassadors with a 96.50% performance score.',
          'Created a promotional and engagement video for the KiroVerse Workshop to promote the event and encourage community participation.',
          'Took part in Build & Connect (General Onboarding 2026) and contributed to Mission 1: Build & Connect, Mission 2: Build Night Workshops (hands-on AWS workshops), and Mission 3: Plan & Build (Dash2Career).',
        ],
      },
      {
        id: 'awsup-host',
        period: 'Oct 3–4, 2026',
        org: 'AWS User Group Philippines · Programs Department',
        role: 'Host',
        badge: 'Host',
        tone: 'neutral',
        points: [
          'Hosted AWS Build x Kiro Quick Overnights, facilitating a two-day technology hackathon and supporting program delivery throughout the overnight build session.',
          'Delivered live announcements, speaker introductions, transitions, and adlibs while keeping participants engaged and informed.',
          'Collaborated with the Programs team, speakers, judges, and volunteers to ensure seamless execution of event activities in a fast-paced environment.',
        ],
      },
      {
        id: 'cisco-cadet',
        period: '2026',
        org: 'Cisco NetConnect / CNCP',
        role: 'Enterprise Networking Cadet',
        badge: 'Cadet · In training',
        tone: 'neutral',
        points: [
          'Learning enterprise networking fundamentals.',
          'Exploring networking concepts through Cisco Packet Tracer.',
        ],
      },
    ],
  },
  {
    id: 'earlier-leadership',
    label: 'Earlier leadership',
    note: 'Senior high school · 2024 – 2025',
    items: [
      {
        id: 'scimatech',
        period: 'Sep 2024',
        org: 'Scimatech',
        role: 'President, A³nnovators',
        badge: 'Best Booth',
        tone: 'sage',
        points: [],
        note: 'Led our three-section booth, including a movable wheel shooting range, to the Best Booth award at Scimatech.',
      },
      {
        id: 'technical-head',
        period: 'Nov 2024',
        org: 'Room play-based performance',
        role: 'Head Director of Technicals',
        badge: 'Highest score',
        tone: 'sage',
        points: [],
        note: 'Appointed Head Director of Technicals for a room play-based performance; our group earned the highest score.',
      },
      {
        id: 'broadway-production',
        period: 'Dec 2024 – Feb 2025',
        org: 'Broadway-style auditorium production',
        role: 'Technicals Director, BLOCK 1 STEM AM',
        badge: 'BLOCK 1 STEM AM',
        tone: 'neutral',
        points: [],
        note: 'Directed the technicals team for a Broadway-style auditorium performance inspired by Cruella — my first time leading a group as large as the entire STEM AM department.',
      },
    ],
  },
]
