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
  images: [
    {
      src: '/images/experience/nescafe-campaign/nescafe-campaign.webp',
      alt: 'Revo Jalandoni speaking into a microphone on stage in front of a slide reading “Campaign concept: Code Your Break with Nescafé”, with the AWS User Group e:Novators PH and Hey Roomie logos.',
    },
  ],
  storySlug: 'nescafe-campaign',
}

export const experienceGroups: ExperienceGroup[] = [
  {
    id: 'web-development',
    label: 'Web development',
    note: 'Freelance & volunteer builds',
    items: [
      {
        id: 'boho-haven',
        storySlug: 'boho-haven',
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
        images: [
          {
            src: '/images/experience/boho-haven/01-hero.webp',
            alt: 'Boho Haven website homepage showing a Taal Lake view with the headline “Open the curtain and the lake is already there,” a short description, and booking navigation.',
            caption: 'Live site — hero',
          },
          {
            src: '/images/experience/boho-haven/02-the-stay.webp',
            alt: 'Boho Haven website section titled “The stay” with a description, a “What to expect?” list, and photos labeled Bedroom and The Window.',
            caption: 'The stay',
          },
          {
            src: '/images/experience/boho-haven/03-gallery.webp',
            alt: 'Boho Haven website gallery grid with labeled photos of the building lobby, entertainment area, kitchen, billiard table, dining area, and lounge.',
            caption: 'Gallery',
          },
        ],
      },
      {
        id: 'tfiore',
        storySlug: 'tfiore',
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
        images: [
          {
            src: '/images/experience/tfiore/01-home.webp',
            alt: 'T’Fiore Bouquet Shop homepage with a pink navigation bar, an order prompt, and a product grid showing rose, tulip, and sunflower bouquets with prices.',
            caption: 'Home — bouquets',
          },
          {
            src: '/images/experience/tfiore/02-flowers.webp',
            alt: 'T’Fiore Bouquet Shop product listing with tulip and sunflower bouquet arrangements, color options, and prices.',
            caption: 'Product listing',
          },
        ],
      },
      {
        id: 'pahayagang-palanyag',
        storySlug: 'pahayagang-palanyag',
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
        images: [
          {
            src: '/images/experience/pahayagang/01-home.webp',
            alt: 'Pahayagang Palanyag homepage with a blue navigation bar, an introduction to the community journalism initiative, and a stories section.',
            caption: 'Home',
          },
          {
            src: '/images/experience/pahayagang/02-article.webp',
            alt: 'Pahayagang Palanyag article page titled “PULO: Tadyang ng San Dionisio” with a blue navigation bar and body text in Filipino.',
            caption: 'Article page',
          },
        ],
      },
    ],
  },
  {
    id: 'leadership-community',
    label: 'Leadership & community',
    items: [
      {
        id: 'enovassador',
        storySlug: 'enovassador',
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
        images: [
          {
            src: '/images/experience/enovassador/other.webp',
            alt: 'Revo Jalandoni in a black e:Novators shirt and lanyard giving a thumbs-up in front of a screen reading “BRICK BY BRICK.”',
            caption: 'e:Novassador',
            fit: 'contain',
          },
          {
            src: '/images/experience/enovassador/01-speaking.webp',
            alt: 'A speaker holding a microphone beside a projected slide reading “help founders and their teams discover efficient and low-risk paths to success,” with audience members seated in the foreground.',
            caption: 'Session slide',
          },
          {
            src: '/images/experience/enovassador/02-office-breakout.webp',
            alt: 'Group selfie in front of a screen reading “Office Breakout” at an e:Novators PH event, with attendees giving thumbs-up.',
            caption: 'Office breakout',
          },
          {
            src: '/images/experience/enovassador/03-group.webp',
            alt: 'Group selfie of five attendees at an e:Novators PH event.',
            caption: 'With attendees',
          },
          {
            src: '/images/experience/enovassador/04-presenting.webp',
            alt: 'Revo Jalandoni speaking into a microphone beside a projected slide introducing him as an e:Novators Ambassador, with attendees seated nearby.',
            caption: 'Presenting',
          },
        ],
      },
      {
        id: 'nova-launchpad-qa',
        storySlug: 'nova-launchpad-qa',
        period: 'Nov 29, 2026',
        org: "Nova's Launchpad 2026",
        role: 'QA Judge — e:Novassadors’ Choice Award',
        context: 'AIM Conference Center, Makati',
        badge: 'QA Judge',
        tone: 'sage',
        points: [
          'Served as a QA Judge on the three-member judging panel for the e:Novassadors’ Choice Award.',
          'Ran hands-on product testing and evaluated usability, functionality, technical implementation, and AWS integrations.',
          'Gave feedback directly to founders. The featured startups belong to their founders — my role was judging and testing only.',
        ],
        links: [{ label: 'See event', url: '#events' }],
        images: [
          {
            src: '/images/experience/startup-qa/01-happening-now.webp',
            alt: "Nova's Launchpad “Happening Now” graphic featuring a group on stage holding a certificate, with partner logos along the bottom.",
            caption: 'Happening now',
            fit: 'contain',
          },
          {
            src: '/images/experience/startup-qa/02-title-screen.webp',
            alt: "Stage screen displaying the Nova's Launchpad 2026 title with an astronaut mascot riding a rocket.",
            caption: 'Main stage',
          },
          {
            src: '/images/experience/startup-qa/03-audience.webp',
            alt: "Group photo of attendees and organizers in front of the Nova's Launchpad 2026 stage screens.",
            caption: 'Group photo',
          },
        ],
      },
      {
        id: 'awsup-host',
        storySlug: 'awsup-host',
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
        images: [
          {
            src: '/images/experience/hosting/01-open-arms.webp',
            alt: "Revo Jalandoni posing with open arms on stage in front of a screen reading 'BON — Build Over Nights: Kiro x Quick Hackathon'.",
            caption: 'Main stage',
          },
          {
            src: '/images/experience/hosting/02-hosting-mic.webp',
            alt: 'Revo Jalandoni speaking into a microphone and gesturing toward the audience during Build Over Nights.',
            caption: 'Hosting on stage',
          },
          {
            src: '/images/experience/hosting/03-participants.webp',
            alt: 'Attendees seated at long tables during the Build Over Nights hackathon.',
            caption: 'Attendees',
          },
        ],
      },
      {
        id: 'cisco-cadet',
        storySlug: 'cisco-cadet',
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
        storySlug: 'scimatech',
        period: 'Sep 2024',
        org: 'Scimatech',
        role: 'President, A³nnovators',
        badge: 'Best Booth',
        tone: 'sage',
        points: [],
        note: 'Led our three-section booth, including a movable wheel shooting range, to the Best Booth award at Scimatech.',
        images: [
          {
            src: '/images/experience/scimatech/01-trophy-certificate.webp',
            alt: 'A gold Best Booth trophy beside a Certificate of Recognition awarded to A³ Innovators at SciMaTech 2024.',
            caption: 'Best Booth award',
          },
          {
            src: '/images/experience/scimatech/02-awarding.webp',
            alt: 'Revo Jalandoni holding the Best Booth trophy and giving a thumbs-up beside two groupmates in front of a SciMaTech 2024 awarding ceremony slide.',
            caption: 'Awarding ceremony',
          },
          {
            src: '/images/experience/scimatech/03-booth.webp',
            alt: 'Revo Jalandoni taking a selfie at the A³ Innovators booth during SciMaTech 2024.',
            caption: 'At the booth',
          },
          {
            src: '/images/experience/scimatech/04-group.webp',
            alt: 'Group photo of the A³ Innovators team posing in front of their “A³NNOVATORS” booth banner.',
            caption: 'The team',
          },
        ],
      },
      {
        id: 'technical-head',
        storySlug: 'technical-head',
        period: 'Nov 2024',
        org: 'Room play-based performance',
        role: 'Head Director of Technicals',
        badge: 'Highest score',
        tone: 'sage',
        points: [],
        note: 'Appointed Head Director of Technicals for a room play-based performance; our group earned the highest score.',
        images: [
          {
            src: '/images/experience/technical-head/01-console.webp',
            alt: 'Laptop screen displaying a lighting cue script beside a room lit red during a play rehearsal.',
            caption: 'Lighting cues',
          },
          {
            src: '/images/experience/technical-head/02-lighting-rig.webp',
            alt: 'Revo Jalandoni standing beside a clamp-lamp lighting rig mounted on a stand under purple light.',
            caption: 'Lighting rig',
          },
          {
            src: '/images/experience/technical-head/03-group-stage.webp',
            alt: 'Group photo of the cast and crew seated on stage beneath colored lights.',
            caption: 'Cast and crew',
          },
          {
            src: '/images/experience/technical-head/04-stage-light.webp',
            alt: 'Revo Jalandoni giving a thumbs-up while seated beneath a clamp-lamp lighting rig glowing red.',
            caption: 'On lights',
          },
        ],
      },
      {
        id: 'broadway-production',
        storySlug: 'broadway-production',
        period: 'Dec 2024 – Feb 2025',
        org: 'Broadway-style auditorium production',
        role: 'Technicals Director, BLOCK 1 STEM AM',
        badge: 'BLOCK 1 STEM AM',
        tone: 'neutral',
        points: [],
        note: 'Directed the technicals team for a Broadway-style auditorium performance inspired by Cruella — my first time leading a group as large as the entire STEM AM department.',
        images: [
          {
            src: '/images/experience/broadway/01-outfit.webp',
            alt: 'Revo Jalandoni in a brown shirt and white cap with a shoulder bag, standing on a covered walkway.',
            caption: 'Production day',
          },
          {
            src: '/images/experience/broadway/02-lighting-gear.webp',
            alt: 'LED par lights, a power strip, cables, and a speaker on a tiled floor during technical setup.',
            caption: 'Lighting setup',
          },
          {
            src: '/images/experience/broadway/03-rehearsal.webp',
            alt: 'Performers rehearsing under green, red, and purple stage lights.',
            caption: 'Rehearsal',
          },
          {
            src: '/images/experience/broadway/04-camera-rig.webp',
            alt: 'Revo Jalandoni holding and checking a camera mounted on a rig during the production.',
            caption: 'Camera rig',
          },
        ],
      },
    ],
  },
]
