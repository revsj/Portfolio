import { documentationLinks } from './documentation'
import type { EventItem, EventStub } from './types'

/** Featured events: dates, roles, and details from Revo's approved brief. */
export const featuredEvents: EventItem[] = [
  {
    id: 'build-over-nights',
    storySlug: 'build-over-nights',
    dateLabel: 'OCT 3–4, 2026',
    name: 'AWS Build Over Nights: Build x Kiro Quick Overnights',
    badge: 'Host',
    tone: 'official',
    points: [
      'One of the event hosts for AWS Build x Kiro Quick Overnights, a two-day hackathon and overnight build session.',
      'Delivered live announcements, speaker introductions, transitions, and adlibs.',
      'Worked with the Programs team, speakers, judges, and volunteers to keep the program moving.',
    ],
    links: documentationLinks['build-over-nights'],
    images: [
      {
        src: '/images/events/build-over-nights/01-open-arms.webp',
        alt: "Revo Jalandoni posing with open arms on stage in front of a screen reading 'BON — Build Over Nights: Kiro x Quick Hackathon'.",
        caption: 'Main stage',
      },
      {
        src: '/images/events/build-over-nights/02-hosting-mic.webp',
        alt: 'Revo Jalandoni speaking into a microphone and gesturing toward the audience during Build Over Nights.',
        caption: 'Hosting on stage',
      },
      {
        src: '/images/events/build-over-nights/03-cohost.webp',
        alt: 'Revo Jalandoni and a co-host speaking into microphones on stage during Build Over Nights.',
        caption: 'With a co-host',
      },
      {
        src: '/images/events/build-over-nights/04-participants.webp',
        alt: 'Attendees seated at long tables during the Build Over Nights hackathon.',
        caption: 'Attendees',
      },
    ],
  },
  {
    id: 'buildspace-2-0',
    storySlug: 'buildspace-2-0',
    dateLabel: 'NOV 14–15, 2026',
    name: 'Buildspace 2.0',
    badge: 'Speaker',
    tone: 'neutral',
    points: [
      'Day 2 speaker at AWS User Group e:Novators Philippines Buildspace 2.0, themed “Start-Up Launchpad: From Ideas to Impact.”',
      'Shared my journey from zero to e:Novassador, along with upcoming community activities, the roadmap, collaboration initiatives, and opportunities for students, builders, startups, and aspiring technopreneurs.',
    ],
    links: documentationLinks['buildspace-2-0'],
    images: [
      {
        src: '/images/events/buildspace-2-0/01-speaker-poster.webp',
        depth: false,
        alt: "Buildspace 2.0 Day 2 speaker graphic reading 'Awsug e:Novators PH Buildspace 2.0 — Philippine Start-Up Launchpad: From Ideas to Impact' and 'From Zero to eNovassador', featuring Revo Jalandoni giving a thumbs-up.",
        caption: 'Day 2 speaker graphic',
      },
      {
        src: '/images/certificates/buildspace-2-0-speaker.webp',
        depth: false,
        alt: "e:Novators Certificate of Recognition presented to Revo Marcial Jalandoni as a speaker at BuildSpace 2.0, with the theme 'Start-Up Launchpad: From Ideas to Impact.'",
        caption: 'Speaker recognition',
      },
    ],
  },
  {
    id: 'novas-launchpad-2026',
    storySlug: 'novas-launchpad-2026',
    dateLabel: 'NOV 29, 2026',
    name: "Nova's Launchpad 2026",
    location: 'AIM Conference Center, Makati',
    badge: 'QA Judge',
    tone: 'sage',
    points: [
      "QA Judge on the three-member panel for the e:Novassadors' Choice Award.",
      'Tested products hands-on, evaluating usability, functionality, technical implementation, and AWS integrations.',
      'Gave feedback directly to founders. The featured startups belong to their founders — my role was judging and testing only.',
    ],
    links: documentationLinks['novas-launchpad-2026'],
    images: [
      {
        src: '/images/events/novas-launchpad/01-title-screen.webp',
        depth: false,
        alt: "Stage screen displaying the Nova's Launchpad 2026 title with an astronaut mascot riding a rocket.",
        caption: 'Main stage',
      },
      {
        src: '/images/events/novas-launchpad/02-happening-now.webp',
        depth: false,
        alt: "Nova's Launchpad “Happening Now” graphic featuring a group on stage holding a certificate, with partner logos along the bottom.",
        caption: 'Happening now',
      },
      {
        src: '/images/events/novas-launchpad/03-audience.webp',
        alt: "Group photo of attendees and organizers in front of the Nova's Launchpad 2026 stage screens.",
        caption: 'Group photo',
      },
    ],
  },
]

/** Also attended / participated, shown compactly under "Also in the room". */
export const otherEvents: EventStub[] = [
  {
    name: 'FWDP Community Day',
    storySlug: 'fwdp-community-day',
    dateLabel: 'JAN 13, 2024',
    role: 'Attendee',
    note: 'Filipino Web Development Peers at UCP C.I.T week',
    images: [
      {
        src: '/images/events/fwdp-community-day/01-group.webp',
        alt: 'Six attendees posing together inside a gymnasium during FWDP Community Day.',
        caption: 'Group photo',
      },
      {
        src: '/images/events/fwdp-community-day/02-table.webp',
        alt: 'Selfie of attendees seated along a table with paper cups at FWDP Community Day.',
        caption: 'At the table',
      },
      {
        src: '/images/events/fwdp-community-day/03-cit-week.webp',
        alt: 'Group photo in front of CIT WEEK lettering on a whiteboard, framed by the Filipino Web Development Peers banner.',
        caption: 'CIT Week',
      },
    ],
  },
  {
    name: 'KiroVerse Workshop',
    storySlug: 'kirovers-workshop',
    dateLabel: 'JUN 19, 2026',
    role: 'Participant',
    note: 'Created the promo and engagement video',
    url: 'https://www.facebook.com/share/r/1JpnPNAzJE/',
    linkLabel: 'Promo reel',
  },
  {
    name: 'AWS Student Community Day Mega Manila 2026',
    storySlug: 'aws-student-community-day',
    role: 'Participant · Content creator',
    note: 'Created event content and interviewed attendees',
    links: documentationLinks['aws-student-community-day'],
    images: [
      {
        src: '/images/events/comday/01-auditorium.webp',
        alt: 'Wide group photo of attendees making hand hearts in an auditorium in front of a screen reading “Thank you so much everyone!”',
        caption: 'Auditorium photo',
      },
      {
        src: '/images/events/comday/02-selfie.webp',
        alt: 'Revo Jalandoni and another attendee smiling for a selfie in red auditorium seats.',
        caption: 'With an attendee',
      },
      {
        src: '/images/events/comday/03-with-attendees.webp',
        alt: 'Revo Jalandoni posing with an attendee in front of the AWS Student Community Day Mega Manila 2026 stage screen.',
        caption: 'On the floor',
      },
      {
        src: '/images/events/comday/04-group.webp',
        alt: 'Group selfie of attendees posing in front of the AWS Student Community Day Mega Manila 2026 stage screen.',
        caption: 'Group selfie',
      },
    ],
  },
  {
    name: 'FIFA × AFC Agentic Football Cup Workshop',
    storySlug: 'agentic-football-cup',
    role: 'Participant',
    note: 'Team eNovabytes · explored Amazon Bedrock AgentCore',
    links: documentationLinks['agentic-football-cup'],
    images: [
      {
        src: '/images/events/agentic-football-cup/01-poster.webp',
        alt: 'Agentic Football Cup 2026 event poster for the AWS User Group Philippines, dated June 12, 2026 at AWS Headquarter, BGC, Taguig.',
        caption: 'Event poster',
        fit: 'contain',
      },
      {
        src: '/images/events/agentic-football-cup/02-participants.webp',
        alt: 'Participants working on laptops at tables in a workshop room during the Agentic Football Cup.',
        caption: 'Hands-on session',
      },
      {
        src: '/images/events/agentic-football-cup/03-at-laptop.webp',
        alt: 'Revo Jalandoni taking a selfie beside a laptop displaying an AWS Kiro diagram during the Agentic Football Cup workshop.',
        caption: 'Building with Kiro',
      },
      {
        src: '/images/events/agentic-football-cup/04-stage-slide.webp',
        depth: false,
        alt: 'Revo Jalandoni standing in front of a projected “Agentic Football Cup” title slide.',
        caption: 'Main stage',
      },
    ],
  },
  {
    name: 'Founders Live in Manila',
    storySlug: 'founders-live-manila',
    role: 'Attendee',
    note: 'Startup showcase by Seekers Guild',
    links: documentationLinks['founders-live-manila'],
    images: [
      {
        src: '/images/events/founders-live/01-on-stage.webp',
        alt: 'Revo Jalandoni standing in front of a projected “Founders Live in Manila” title slide.',
        caption: 'On stage',
      },
      {
        src: '/images/events/founders-live/02-audience.webp',
        alt: 'Audience seated in a warm-lit room watching a Founders Live in Manila session.',
        caption: 'Audience',
      },
      {
        src: '/images/events/founders-live/03-group.webp',
        alt: 'Group photo of attendees posing in front of a Founders Live in Manila stage screen.',
        caption: 'Group photo',
      },
    ],
  },
]
