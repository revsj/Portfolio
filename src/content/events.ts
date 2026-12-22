import type { EventItem, EventStub } from './types'

/** Featured events: dates, roles, and details from Revo's approved brief. */
export const featuredEvents: EventItem[] = [
  {
    id: 'build-over-nights',
    dateLabel: 'OCT 3–4, 2026',
    name: 'AWS Build Over Nights: Build x Kiro Quick Overnights',
    badge: 'Host',
    tone: 'official',
    points: [
      'One of the event hosts for AWS Build x Kiro Quick Overnights, a two-day hackathon and overnight build session.',
      'Delivered live announcements, speaker introductions, transitions, and adlibs.',
      'Worked with the Programs team, speakers, judges, and volunteers to keep the program moving.',
    ],
    image: {
      src: '/images/events/build-over-nights.webp',
      alt: "Revo Jalandoni posing with open arms on stage in front of a screen reading 'BON — Build Over Nights: Kiro x Quick Hackathon'.",
    },
  },
  {
    id: 'buildspace-2-0',
    dateLabel: 'NOV 14–15, 2026',
    name: 'Buildspace 2.0',
    badge: 'Speaker',
    tone: 'neutral',
    points: [
      'Day 2 speaker at AWS User Group e:Novators Philippines Buildspace 2.0, themed “Start-Up Launchpad: From Ideas to Impact.”',
      'Shared my journey from zero to e:Novassador, along with upcoming community activities, the roadmap, collaboration initiatives, and opportunities for students, builders, startups, and aspiring technopreneurs.',
    ],
    image: {
      src: '/images/events/buildspace-2-0.webp',
      alt: "Buildspace 2.0 Day 2 speaker graphic reading 'Awsug e:Novators PH Buildspace 2.0 — Philippine Start-Up Launchpad: From Ideas to Impact' and 'From Zero to eNovassador', featuring Revo Jalandoni giving a thumbs-up.",
    },
  },
  {
    id: 'novas-launchpad-2026',
    dateLabel: 'NOV 29, 2026',
    name: "Nova's Launchpad 2026",
    location: 'AIM Conference Center, Makati',
    badge: 'QA Judge',
    tone: 'sage',
    points: [
      "QA Judge for the e:Novassadors' Choice Award as part of a three-member judging panel.",
      'Ran hands-on product testing and evaluated usability, functionality, technical implementation, and AWS integrations.',
      'Gave feedback directly to founders. The featured startups belong to their founders — my role was judging and testing only.',
    ],
    image: {
      src: '/images/events/novas-launchpad.webp',
      alt: "Stage screen displaying the Nova's Launchpad 2026 title with an astronaut mascot riding a rocket.",
    },
  },
]

/** Also attended / participated, shown compactly under "Also in the room". */
export const otherEvents: EventStub[] = [
  {
    name: 'FWDP Community Day',
    dateLabel: 'JAN 13, 2024',
    role: 'Attendee',
    note: 'Filipino Web Development Peers at UCP C.I.T week',
  },
  {
    name: 'KiroVerse Workshop',
    dateLabel: 'JUN 19, 2026',
    role: 'Participant',
    note: 'Created the promo and engagement video',
    url: 'https://www.facebook.com/share/r/1JpnPNAzJE/',
    linkLabel: 'Promo reel',
  },
  {
    name: 'AWS Student Community Day Mega Manila 2026',
    role: 'Participant · Content creator',
    note: 'Created event content and interviewed attendees',
  },
  {
    name: 'FIFA × AFC Agentic Football Cup Workshop',
    role: 'Participant',
    note: 'Team eNovabytes · explored Amazon Bedrock AgentCore; did not win',
  },
  {
    name: 'Founders Live in Manila',
    role: 'Attendee',
    note: 'Startup showcase by Seekers Guild',
  },
]
