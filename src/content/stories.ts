import { documentationLinks } from './documentation'
import { storyGalleries } from './story-images'
import type { ImageAsset, Story } from './types'

/**
 * Long-form stories behind each Leadership & community entry and each Event.
 * Facts and quotes come from Revo's approved brief; names are limited to the
 * approved list. Shared source photo sets feed their experience and event stories.
 */
const campaignImages: ImageAsset[] = [
  {
    src: '/images/experience/nescafe-campaign/nescafe-campaign.webp',
    alt: 'Revo Jalandoni speaking into a microphone on stage in front of a slide reading “Campaign concept: Code Your Break with Nescafé”, with the AWS User Group e:Novators PH and Hey Roomie logos.',
    caption: 'Campaign concept — Code Your Break with Nescafé',
  },
]

const bohoImages: ImageAsset[] = [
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
]

const tfioreImages: ImageAsset[] = [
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
]

export const stories: Story[] = [
  // ───────────────────────── Leadership & community ─────────────────────────
  {
    slug: 'nescafe-campaign',
    kind: 'experience',
    kicker: 'Leadership & community · Campaign leadership',
    title: 'NESCAFÉ × Hey Roomie UGC Campaign',
    dateLabel: 'November – December 2026',
    role: 'Project Lead — UGC Campaign',
    summary:
      'Leading a paid brand partnership campaign that connected NESCAFÉ Ready-to-Drink with student and tech communities through creator content and a UGC contest.',
    paragraphs: [
      'e:Novators PH partnered with Hey Roomie on a campaign for NESCAFÉ Ready-to-Drink, connecting the brand with student and tech communities through creator content and community engagement.',
      'I led the user-generated content (UGC) contest and pitched the concept “Code your break with Nescafé,” developing it around the everyday break of students and builders. The work spanned the contest mechanics, publicity material, and caption.',
      'As e:Novators’ authorized representative, I signed the partnership agreement. I also planned an on-ground activation at re<Wind 2026 with a raffle and product-as-prop content, and created a shareable campaign guide to help other e:Novators offices take part.',
      'In scope were the UGC contest and amplification of a KOL post featuring Nadine Lustre.',
    ],
    tags: [
      'Project leadership',
      'Campaign planning',
      'Content strategy',
      'Community engagement',
      'Partnership coordination',
    ],
    partnerGroups: [
      { label: 'Partners', items: ['NESCAFÉ Ready-to-Drink', 'Hey Roomie'] },
      { label: 'Community', items: ['AWS User Group e:Novators Philippines'] },
    ],
    images: campaignImages,
  },
  {
    slug: 'boho-haven',
    kind: 'experience',
    kicker: 'Leadership & community · Web development',
    title: 'Boho Haven',
    dateLabel: 'Aug – Nov 2026',
    role: 'Web Developer',
    venue: 'Freelance · Remote · React, Vite & Tailwind CSS v4',
    summary:
      'A responsive website for a Tagaytay condo rental, designed and developed to strengthen the business’s digital presence.',
    paragraphs: [
      'Boho Haven is a Tagaytay condo rental. I designed and developed its responsive website to strengthen the business’s digital presence, working freelance and remotely with React, Vite, and Tailwind CSS v4.',
      'The build centered on a transparent navigation overlay, a hero section that opens on the Taal Lake view, and an image gallery with a lightbox and zoom controls so guests can explore the stay before booking.',
    ],
    tags: ['React', 'Vite', 'Tailwind CSS v4', 'Responsive design', 'Image lightbox'],
    partnerGroups: [{ label: 'Client', items: ['Boho Haven'] }],
    links: [{ label: 'Live site', url: 'https://boho-haven.vercel.app' }],
    images: bohoImages,
  },
  {
    slug: 'tfiore',
    kind: 'experience',
    kicker: 'Leadership & community · Web development',
    title: 'T’Fiore Bouquet Business',
    dateLabel: 'May – Jun 2025',
    role: 'Web Developer',
    venue: 'Freelance · Remote',
    summary:
      'A website for a small bouquet business, built to establish and strengthen its online presence.',
    paragraphs: [
      'T’Fiore Bouquet Business is a small handcrafted bouquet shop. I developed its website to establish and strengthen the business’s online presence, working freelance and remotely.',
      'The platform showcases the business’s handcrafted bouquet products, giving customers an accessible way to explore its offerings and learn about the brand — with product listings for rose, tulip, and sunflower arrangements, color options, and prices.',
    ],
    tags: ['Web development', 'Responsive design', 'Product showcase'],
    partnerGroups: [{ label: 'Client', items: ['T’Fiore Bouquet Business'] }],
    links: [{ label: 'Live site', url: 'https://t-fiorebouquetshop.vercel.app/' }],
    images: tfioreImages,
  },
  {
    slug: 'pahayagang-palanyag',
    kind: 'experience',
    kicker: 'Leadership & community · Web development',
    title: 'Pahayagang Palanyag',
    dateLabel: 'Apr – Jun 2025',
    role: 'Web Developer',
    venue: 'Volunteer · Remote · HTML & Tailwind CSS',
    summary:
      'Volunteer web development for a community journalism platform sharing stories and amplifying the voices of Parañaqueños.',
    paragraphs: [
      'Pahayagang Palanyag is a community-powered journalism initiative for Parañaque. As a volunteer web developer, I contributed to the development and maintenance of its online platform, which shares community stories and amplifies the voices of Parañaqueños.',
      'The work covered HTML and Tailwind CSS, helping build and improve website features, layout, and overall user experience — from the homepage and story listings to article pages.',
    ],
    tags: ['HTML', 'Tailwind CSS', 'Web maintenance', 'Community journalism'],
    partnerGroups: [{ label: 'Publication', items: ['Pahayagang Palanyag'] }],
    links: [{ label: 'Live site', url: 'https://pahayagang-palanyag2.vercel.app/' }],
    images: storyGalleries.pahayagang,
  },
  {
    slug: 'enovassador',
    kind: 'experience',
    kicker: 'Leadership & community · Ambassador',
    title: 'e:Novassador: Build & Connect',
    dateLabel: 'May 2026 – Dec 2026',
    role: 'e:Novassador (Ambassador)',
    venue: 'AWS User Group e:Novators Philippines · Universal College of Parañaque',
    summary:
      'Serving as an e:Novassador for AWS User Group e:Novators Philippines while representing Universal College of Parañaque.',
    paragraphs: [
      'I officially joined AWS User Group e:Novators Philippines as an e:Novassador. I hope to help students learn, connect, and grow.',
      'My journey in technology started at 15 with a desire to build solutions that create impact. I met my mentor and community lead, Marvin Barrios, in 2023 during senior high school.',
      'As e:Novassador, I represented Universal College of Parañaque in the community, ranked Top 3 among e:Novassadors with a 96.50% performance score, and created a promotional and engagement video for the KiroVerse Workshop to promote the event and encourage community participation. I took part in Build & Connect (General Onboarding 2026) and contributed to Mission 1: Build & Connect, Mission 2: Build Night Workshops (hands-on AWS workshops), and Mission 3: Plan & Build (Dash2Career).',
    ],
    takeaways: [
      'Great innovation begins with solving real problems.',
      'Success comes from continuous learning, validating ideas early, building with users in mind, and failing fast, learning faster, and iterating better.',
      'Passion, consistency, and action matter more than perfection.',
    ],
    partnerGroups: [
      {
        label: 'Community',
        items: ['AWS User Group e:Novators Philippines', 'Universal College of Parañaque'],
      },
    ],
    people: [
      { name: 'Marvin Barrios', role: 'Mentor & community lead' },
      { name: 'Shaine Ocampo', role: 'Community Co-Lead' },
      { name: 'Hyacinth Vannes Ramos', role: 'Events & Programs Director' },
      { name: 'Dave Aillerr Rivas', role: 'Start-up Development Office' },
      { name: 'Lawrence Panes', role: 'Start-up Development Office' },
      { name: 'Fahad Hadji Esmael', role: 'Start-up Development Office' },
      { name: 'Ethan Dreiz Baltazar' },
      { name: 'Alexandre Andrei Nevero', role: 'Fellow e:Novassador' },
      { name: 'Alvin Dellomas', role: 'Fellow e:Novassador' },
      { name: 'Gabriel John Solomon', role: 'Fellow e:Novassador' },
      { name: 'John Ray Cacananta', role: 'Fellow e:Novassador' },
      { name: 'John Constantine Acuesta', role: 'Fellow e:Novassador' },
      { name: 'Vince Anjo Villar', role: 'Fellow e:Novassador' },
    ],
    links: documentationLinks.enovassador,
    images: storyGalleries.enovassador,
  },
  {
    slug: 'nova-launchpad-qa',
    kind: 'experience',
    kicker: 'Leadership & community · Judging',
    title: 'QA Judge, Nova’s Launchpad 2026',
    dateLabel: 'Nov 29, 2026',
    role: 'QA Judge — e:Novassadors’ Choice Award',
    venue: 'AIM Conference Center, Makati',
    summary:
      'Testing products and giving feedback to founders as part of the judging panel for the e:Novassadors’ Choice Award.',
    paragraphs: [
      'At Nova’s Launchpad 2026, hosted by AWS User Group e:Novators Philippines at the Asian Institute of Management in Makati City, I formed the judging panel for the e:Novassadors’ Choice Award with John Ray Cacananta and Alvin Dellomas.',
      'We ran hands-on product testing, evaluated usability and functionality, explored technical implementations and AWS integrations, and gave feedback directly to founders.',
      'The featured startups belong to their founders — my role was judging and testing only. I also reconnected with Gene from the FWDP community.',
    ],
    featuredStartups: [
      'TikaTap — IoT-enabled used cooking oil recycling',
      'Wika PH — heritage language learning app',
      'iSkolar — student opportunities platform',
      'Studiskarte — verified campus marketplace',
      'ANSE — AI-powered study hub',
    ],
    tags: ['Product testing', 'Usability', 'AWS integrations', 'Founder feedback'],
    partnerGroups: [
      { label: 'Community', items: ['AWS User Group e:Novators Philippines'] },
      { label: 'Event', items: ['Nova’s Launchpad'] },
    ],
    people: [
      { name: 'John Ray Cacananta', role: 'Judge, e:Novassadors’ Choice Award' },
      { name: 'Alvin Dellomas', role: 'Judge, e:Novassadors’ Choice Award' },
      { name: 'Gene', role: 'FWDP community' },
    ],
    links: documentationLinks['nova-launchpad-qa'],
    images: storyGalleries['qa-tester'],
  },
  {
    slug: 'awsup-host',
    kind: 'experience',
    kicker: 'Leadership & community · Hosting',
    title: 'AWS Build Over Nights — Host',
    dateLabel: 'Oct 3–4, 2026',
    role: 'Host',
    venue: 'AWS User Group Philippines · Programs Department',
    summary:
      'One of the hosts for AWS Build x Kiro Quick Overnights, a two-day hackathon and overnight build session.',
    paragraphs: [
      'Build Over Nights by AWS User Group Philippines brought together two days of building and one whole night of locking in, with builders from different cities and tracks working with Kiro, Quick, and Agora — from Climate, Academic, and Education to the Innovation Cup Championship.',
      'I was one of the hosts, alongside Charlote Nano, Amiel Riche Guteza, and Vince Joshua Gaurano. I delivered live announcements, speaker introductions, transitions, and adlibs, and collaborated with the Programs team, speakers, judges, and volunteers to keep the program moving.',
      'I watched participants go from brainstorming to building to pitching, and met engineers, founders, CEOs, community leaders, volunteers, and builders.',
      'I used to be scared and shy of holding a microphone or speaking in front of people. Maybe it was self-rejection more than fear. I kept going, and learned that becoming who you want to be starts with giving yourself permission to try.',
    ],
    quote: { text: 'Don’t be afraid to be afraid.', attribution: 'Lantern Series' },
    tags: ['Hosting', 'Hackathon', 'Program flow', 'Public speaking'],
    partnerGroups: [
      { label: 'Organizer', items: ['AWS User Group Philippines — Programs Department'] },
      { label: 'Platforms', items: ['Kiro', 'Quick', 'Agora'] },
    ],
    people: [
      { name: 'Charlote Nano', role: 'Co-host' },
      { name: 'Amiel Riche Guteza', role: 'Co-host' },
      { name: 'Vince Joshua Gaurano', role: 'Co-host' },
    ],
    links: documentationLinks['awsup-host'],
    images: storyGalleries.hosting,
  },
  {
    slug: 'cisco-cadet',
    kind: 'experience',
    kicker: 'Leadership & community · Enterprise networking',
    title: 'Cisco NetConnect / CNCP — Enterprise Networking Cadet',
    dateLabel: '2026',
    role: 'Enterprise Networking Cadet',
    summary:
      'Learning enterprise networking fundamentals and exploring networking concepts through Cisco Packet Tracer.',
    paragraphs: [
      'As an Enterprise Networking Cadet with Cisco NetConnect / CNCP, I am learning enterprise networking fundamentals.',
      'I am exploring networking concepts through Cisco Packet Tracer.',
    ],
    tags: ['Enterprise networking', 'Cisco Packet Tracer', 'In training'],
    partnerGroups: [{ label: 'Program', items: ['Cisco NetConnect / CNCP'] }],
    images: [],
  },
  {
    slug: 'scimatech',
    kind: 'experience',
    kicker: 'Leadership & community · Leadership',
    title: 'Scimatech — Best Booth with A³nnovators',
    dateLabel: 'Sep 2024',
    role: 'President, A³nnovators',
    summary:
      'Led the A³nnovators booth at Scimatech, where our three-section booth won Best Booth.',
    paragraphs: [
      'At the Scimatech event for STEM, we won Best Booth. Our booth, A³nnovators, had three sections, including a movable wheel shooting range.',
      'As their president, I was very proud of how the group supported each other through packed schedules.',
    ],
    tags: ['Leadership', 'STEM', 'Booth design', 'Best Booth'],
    partnerGroups: [
      { label: 'Booth', items: ['A³nnovators'] },
      { label: 'Event', items: ['Scimatech'] },
    ],
    images: storyGalleries.scimatech,
  },
  {
    slug: 'technical-head',
    kind: 'experience',
    kicker: 'Leadership & community · Technical direction',
    title: 'Technical Head — Room Play-Based Performance',
    dateLabel: 'Nov 2024',
    role: 'Head Director of Technicals',
    summary:
      'Appointed Head Director of Technicals for a room play-based performance, which earned the highest score.',
    paragraphs: [
      'I was appointed Head Director of Technicals for a room play-based performance.',
      'It let me showcase technical skills and connect with others, and our group earned the highest score.',
    ],
    tags: ['Technical direction', 'Lighting', 'Stage management'],
    images: storyGalleries['technical-head'],
  },
  {
    slug: 'broadway-production',
    kind: 'experience',
    kicker: 'Leadership & community · Technical direction',
    title: 'Broadway Production — BLOCK 1 STEM AM',
    dateLabel: 'Dec 2024 – Feb 2025',
    role: 'Director of the Technicals Team',
    venue: 'BLOCK 1 STEM AM',
    summary:
      'Directed the technicals team for a Broadway-style auditorium performance inspired by Cruella.',
    paragraphs: [
      'I served as Director of the Technicals Team for BLOCK 1 STEM AM in a Broadway-style auditorium performance inspired by Cruella.',
      'It was my first time leading such a large group — the entire STEM AM department. It was overwhelming at times, but I pushed through with my team and rediscovered my strengths.',
    ],
    tags: ['Technical direction', 'Lighting', 'Camera', 'Stage production'],
    partnerGroups: [{ label: 'Production', items: ['BLOCK 1 STEM AM'] }],
    images: storyGalleries.broadway,
  },

  // ───────────────────────────────── Events ─────────────────────────────────
  {
    slug: 'build-over-nights',
    kind: 'event',
    kicker: 'Event · Hosting',
    title: 'AWS Build Over Nights: Build x Kiro Quick Overnights',
    dateLabel: 'Oct 3–4, 2026',
    role: 'Host',
    venue: 'AWS User Group Philippines · Programs Department',
    summary:
      'Hosting a two-day hackathon and overnight build session with builders from different cities and tracks.',
    paragraphs: [
      'Build Over Nights by AWS User Group Philippines brought together two days of building and one whole night of locking in, with builders from different cities and tracks working with Kiro, Quick, and Agora — from Climate, Academic, and Education to the Innovation Cup Championship.',
      'I was one of the hosts, alongside Charlote Nano, Amiel Riche Guteza, and Vince Joshua Gaurano. I delivered live announcements, speaker introductions, transitions, and adlibs, and collaborated with the Programs team, speakers, judges, and volunteers to keep the program moving.',
      'I watched participants go from brainstorming to building to pitching, and met engineers, founders, CEOs, community leaders, volunteers, and builders.',
      'I used to be scared and shy of holding a microphone or speaking in front of people. Maybe it was self-rejection more than fear. I kept going, and learned that becoming who you want to be starts with giving yourself permission to try.',
    ],
    quote: { text: 'Don’t be afraid to be afraid.', attribution: 'Lantern Series' },
    tags: ['Hosting', 'Hackathon', 'Kiro', 'Quick', 'Agora'],
    partnerGroups: [
      { label: 'Organizer', items: ['AWS User Group Philippines — Programs Department'] },
      { label: 'Platforms', items: ['Kiro', 'Quick', 'Agora'] },
    ],
    people: [
      { name: 'Charlote Nano', role: 'Co-host' },
      { name: 'Amiel Riche Guteza', role: 'Co-host' },
      { name: 'Vince Joshua Gaurano', role: 'Co-host' },
    ],
    links: documentationLinks['awsup-host'],
    images: storyGalleries.hosting,
  },
  {
    slug: 'buildspace-2-0',
    kind: 'event',
    kicker: 'Event · Speaking',
    title: 'Buildspace 2.0 — Day 2 Speaker',
    dateLabel: 'Nov 14–15, 2026',
    role: 'Day 2 Speaker',
    venue: 'AWS User Group e:Novators Philippines',
    summary:
      'Speaking on Day 2 of Buildspace 2.0, themed “Start-Up Launchpad: From Ideas to Impact.”',
    paragraphs: [
      'Buildspace 2.0 by AWS User Group e:Novators Philippines carried the theme “Start-Up Launchpad: From Ideas to Impact.” I was one of the Day 2 speakers.',
      'I shared my journey from zero to e:Novassador, along with the community’s future activities, roadmap, collaboration initiatives, and opportunities for students, builders, startups, and aspiring technopreneurs.',
    ],
    takeaways: [
      'Embrace humiliation — be comfortable being a beginner. (Justin Luzano)',
      'Pressure is privilege — pressure reflects the opportunities entrusted to us. (Joshua Bumanlag)',
      'The importance of showing up — turn presence into meaningful action. (Kristina Diane Aviles)',
      'Join, connect, and step out — communities open doors. (John Ray Cacananta)',
    ],
    tags: ['Public speaking', 'Community building', 'Startups', 'Roadmap'],
    partnerGroups: [
      { label: 'Community', items: ['AWS User Group e:Novators Philippines'] },
    ],
    people: [
      { name: 'Justin Luzano' },
      { name: 'Joshua Bumanlag' },
      { name: 'Kristina Diane Aviles' },
      { name: 'John Ray Cacananta' },
    ],
    links: documentationLinks['buildspace-2-0'],
    images: storyGalleries.speaker,
  },
  {
    slug: 'novas-launchpad-2026',
    kind: 'event',
    kicker: 'Event · Judging',
    title: 'Nova’s Launchpad 2026',
    dateLabel: 'Nov 29, 2026',
    role: 'QA Judge — e:Novassadors’ Choice Award',
    venue: 'AIM Conference Center, Makati',
    summary:
      'Judging the e:Novassadors’ Choice Award through hands-on product testing and direct feedback to founders.',
    paragraphs: [
      'Nova’s Launchpad 2026 was held at the Asian Institute of Management in Makati City, hosted by AWS User Group e:Novators Philippines. With John Ray Cacananta and Alvin Dellomas, I formed the judging panel for the e:Novassadors’ Choice Award.',
      'We ran hands-on product testing and evaluated usability, functionality, technical implementation, and AWS integrations, then gave feedback directly to founders.',
      'The featured startups belong to their founders — my role was judging and testing only. I also reconnected with Gene from the FWDP community.',
    ],
    featuredStartups: [
      'TikaTap — IoT-enabled used cooking oil recycling',
      'Wika PH — heritage language learning app',
      'iSkolar — student opportunities platform',
      'Studiskarte — verified campus marketplace',
      'ANSE — AI-powered study hub',
    ],
    tags: ['Product testing', 'Usability', 'AWS integrations', 'Founder feedback'],
    partnerGroups: [
      { label: 'Community', items: ['AWS User Group e:Novators Philippines'] },
      { label: 'Event', items: ['Nova’s Launchpad'] },
    ],
    people: [
      { name: 'John Ray Cacananta', role: 'Judge, e:Novassadors’ Choice Award' },
      { name: 'Alvin Dellomas', role: 'Judge, e:Novassadors’ Choice Award' },
      { name: 'Gene', role: 'FWDP community' },
    ],
    links: documentationLinks['nova-launchpad-qa'],
    images: storyGalleries['qa-tester'],
  },
  {
    slug: 'fwdp-community-day',
    kind: 'event',
    kicker: 'Event · Community',
    title: 'FWDP Community Day',
    dateLabel: 'Jan 13, 2024',
    role: 'Attendee',
    venue: 'Universal College of Parañaque · C.I.T Week',
    summary:
      'A day with the Filipino Web Development Peers community at a UCP C.I.T week event, meeting the people behind a group that grew from 12 to 8,000+.',
    paragraphs: [
      'A day spent with the FWDP (Filipino Web Development Peers) community at a UCP C.I.T week event. I finally met Sir David Genesis Pedeglorio, the founder, as well as community members Ezekielle Louise Marie Gambong, Renzo Marl Peralta, Al Jon Jimenez, Ariel Lecias, and Athena Abe.',
      'I received Sir David’s invitation a year and a half earlier to join a group of coders. We grew from 12 people chatting and creating events in Discord to 8,000+.',
      'Thanks to Ms. Celestine Chua and Sir Dean Doza of Universal College of Parañaque for the opportunity, and to Sir David and the FWDP community.',
    ],
    tags: ['Community', 'Web development', 'CIT Week'],
    partnerGroups: [
      { label: 'Community', items: ['Filipino Web Development Peers'] },
      { label: 'Venue & support', items: ['Universal College of Parañaque — C.I.T Week'] },
    ],
    people: [
      { name: 'David Genesis Pedeglorio', role: 'Founder, Filipino Web Development Peers' },
      { name: 'Ezekielle Louise Marie Gambong', role: 'FWDP community member' },
      { name: 'Renzo Marl Peralta', role: 'FWDP community member' },
      { name: 'Al Jon Jimenez', role: 'FWDP community member' },
      { name: 'Ariel Lecias', role: 'FWDP community member' },
      { name: 'Athena Abe', role: 'FWDP community member' },
      { name: 'Celestine Chua', role: 'Universal College of Parañaque' },
      { name: 'Dean Doza', role: 'Universal College of Parañaque' },
    ],
    images: storyGalleries.fwdp,
  },
  {
    slug: 'kirovers-workshop',
    kind: 'event',
    kicker: 'Event · Participant & creator',
    title: 'KiroVerse Workshop',
    dateLabel: 'Jun 19, 2026',
    role: 'Participant · Promo video creator',
    summary:
      'Took part in the KiroVerse Workshop and created the promotional and engagement video that encouraged community participation.',
    paragraphs: [
      'I took part in the KiroVerse Workshop and created a promotional and engagement video to promote the event and encourage community participation.',
      'The promo reel is available to watch on Facebook.',
    ],
    tags: ['Video creation', 'Community engagement', 'Workshop'],
    partnerGroups: [
      { label: 'Community', items: ['AWS User Group e:Novators Philippines'] },
    ],
    links: [{ label: 'Promo reel', url: 'https://www.facebook.com/share/r/1JpnPNAzJE/' }],
    images: [],
  },
  {
    slug: 'aws-student-community-day',
    kind: 'event',
    kicker: 'Event · Community',
    title: 'AWS Student Community Day, Mega Manila 2026',
    dateLabel: '2026',
    role: 'Participant · Content creator',
    venue: 'Mega Manila',
    summary:
      'Attended and connected with builders, students, volunteers, and community leaders — and created event content interviewing attendees.',
    paragraphs: [
      'I attended AWS Student Community Day Mega Manila 2026 and connected with builders, students, volunteers, and community leaders from different universities and cities.',
      'I created content at the event, interviewing Julius Akeem De Leon, Lenon Adriano, Hezekiah Dionisio, and Charlote Nano. I was also with Vince Anjo Villar, John Ray Cacananta, the NEX Community, and builders from Bulacan and AWS SBG BulSU (Nico Angelo Agustin, Raven Bituin, John Gabriel Gabon, Kyle Acuna, and others).',
      'Finally, I spoke with Sir Isaeus Guiang and received advice. Thanks to my mentor Marvin Barrios.',
    ],
    tags: ['Content creation', 'Interviews', 'Community', 'Student builders'],
    partnerGroups: [
      { label: 'Organized by', items: ['AWS Student User Group Philippines'] },
      { label: 'Co-presented by', items: ['AWS Student Builder Group Alpha'] },
      { label: 'Venue partners', items: ['Asia Pacific College', 'AWS Student Builder Group APC'] },
      {
        label: 'Community partners',
        items: [
          'AWS Student Builder Group Tempest',
          'AWS Student Builder Group Haribon',
          'AWS Student Builder Group QCU',
          'AWS Student Builder Group PUP Biñan',
          'AWS Student Builder Group Hugo',
          'AWS Learning Club STI Global',
          'AWS Builders UST',
          'AWS User Group e:Novators Philippines',
        ],
      },
      {
        label: 'Platinum sponsors',
        items: [
          'Tutorials Dojo',
          'Agora',
          'Data Engineering Pilipinas',
          'TICKETNATION',
          'Eskwelabs',
        ],
      },
    ],
    people: [
      { name: 'Julius Akeem De Leon', role: 'Interviewee' },
      { name: 'Lenon Adriano', role: 'Interviewee' },
      { name: 'Hezekiah Dionisio', role: 'Interviewee' },
      { name: 'Charlote Nano', role: 'Interviewee' },
      { name: 'Vince Anjo Villar' },
      { name: 'John Ray Cacananta' },
      { name: 'Nico Angelo Agustin', role: 'Builder, AWS SBG BulSU' },
      { name: 'Raven Bituin', role: 'Builder, AWS SBG BulSU' },
      { name: 'John Gabriel Gabon', role: 'Builder, AWS SBG BulSU' },
      { name: 'Kyle Acuna', role: 'Builder, AWS SBG BulSU' },
      { name: 'Isaeus Guiang' },
      { name: 'Marvin Barrios', role: 'Mentor' },
    ],
    links: documentationLinks['aws-student-community-day'],
    images: storyGalleries.comday,
  },
  {
    slug: 'agentic-football-cup',
    kind: 'event',
    kicker: 'Event · Workshop',
    title: 'FIFA × AFC Agentic Football Cup Workshop',
    dateLabel: 'Jun 12, 2026',
    role: 'Participant · Team eNovabytes',
    venue: 'AWS Headquarters, BGC, Taguig',
    summary:
      'Explored building AI agents with Amazon Bedrock AgentCore as part of Team eNovabytes — “Trust the Prompt.”',
    paragraphs: [
      'At the FIFA × AFC Agentic Football Cup Workshop hosted by AWS User Group Philippines at AWS Headquarters in BGC, Taguig, I worked with Team eNovabytes — “Trust the Prompt” — alongside Vince Anjo Villar, Alvin Dellomas, and Gabriel John Solomon.',
      'We explored building AI agents with Amazon Bedrock AgentCore. I learned how much thoughtful, simple, structured prompting matters. We worked through latency issues and ARN-related problems, with help from Sir Kishor Sawant to fix and improve our agents.',
      'I connected with builders including Gaile Espinosa, Sir Isaeus Guiang, and Sir Mark Achiles Flores Jr. We did not win, but Bedrock AgentCore was new to me and I showed up anyway. Showing up, learning, and growing is the real win.',
    ],
    tags: ['Amazon Bedrock AgentCore', 'AI agents', 'Prompting', 'Teamwork'],
    partnerGroups: [
      { label: 'Organizer', items: ['AWS User Group Philippines'] },
      { label: 'Venue', items: ['AWS Headquarters, BGC, Taguig'] },
      { label: 'Team', items: ['eNovabytes'] },
    ],
    people: [
      { name: 'Vince Anjo Villar', role: 'Team eNovabytes' },
      { name: 'Alvin Dellomas', role: 'Team eNovabytes' },
      { name: 'Gabriel John Solomon', role: 'Team eNovabytes' },
      { name: 'Kishor Sawant' },
      { name: 'Gaile Espinosa', role: 'Builder' },
      { name: 'Isaeus Guiang', role: 'Builder' },
      { name: 'Mark Achiles Flores Jr.', role: 'Builder' },
    ],
    links: documentationLinks['agentic-football-cup'],
    images: storyGalleries.agentic,
  },
  {
    slug: 'founders-live-manila',
    kind: 'event',
    kicker: 'Event · Community',
    title: 'Founders Live in Manila by Seekers Guild',
    dateLabel: '2026',
    role: 'Attendee',
    venue: 'Seekers Guild',
    summary:
      'An evening with founders presenting their startups and products, right after AWS Student Community Day.',
    paragraphs: [
      'Right after AWS Student Community Day, I attended Founders Live in Manila with Nico Angelo Agustin, Lenon Adriano, Hezekiah Dionisio, Raven Bituin, John Gabriel Gabon, Kyle Acuna, Julius Akeem De Leon, and my mentor Marvin Barrios.',
      'I learned from founders presenting their startups and products. Fellow e:Novassador John Constantine Acuesta presented his startup, After Class. I also met Rieselle Saure from our FWDP days and Caryl Atienza, whose content inspired me to keep sharing my tech journey.',
    ],
    quote: {
      text: 'If you keep ambitious people around you, their standards will force you to raise yours.',
    },
    tags: ['Startups', 'Founders', 'Community', 'Storytelling'],
    partnerGroups: [
      { label: 'Organizer', items: ['Seekers Guild'] },
      {
        label: 'Community',
        items: ['Filipino Web Development Peers', 'AWS User Group e:Novators Philippines'],
      },
    ],
    people: [
      { name: 'Marvin Barrios', role: 'Mentor' },
      { name: 'Nico Angelo Agustin' },
      { name: 'Lenon Adriano' },
      { name: 'Hezekiah Dionisio' },
      { name: 'Raven Bituin' },
      { name: 'John Gabriel Gabon' },
      { name: 'Kyle Acuna' },
      { name: 'Julius Akeem De Leon' },
      { name: 'John Constantine Acuesta', role: 'Fellow e:Novassador · presented After Class' },
      { name: 'Rieselle Saure', role: 'FWDP community' },
      { name: 'Caryl Atienza' },
    ],
    links: documentationLinks['founders-live-manila'],
    images: storyGalleries.founders,
  },
]

export const STORY_SLUGS: readonly string[] = stories.map((story) => story.slug)

const storiesBySlug = new Map(stories.map((story) => [story.slug, story]))

export function getStory(slug: string): Story | undefined {
  return storiesBySlug.get(slug)
}

export function isStorySlug(slug: string): boolean {
  return storiesBySlug.has(slug)
}
