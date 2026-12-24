import type { ImageAsset } from './types'

type GalleryEntry = Omit<ImageAsset, 'src'> & { n: number }

/** Build a gallery from files named `01.webp`, `02.webp`, ... in a story folder */
function gallery(set: string, entries: GalleryEntry[]): ImageAsset[] {
  return entries.map(({ n, ...rest }) => {
    const depth = rest.depth ?? rest.fit !== 'contain'
    return {
      src: `/images/stories/${set}/${String(n).padStart(2, '0')}.webp`,
      ...rest,
      depth,
    }
  })
}

/**
 * Every image from each topic's Assets folder, converted to WebP.
 * Shared source folders (QA Tester, Hosting) intentionally feed both their
 * experience story and their event story.
 */
export const storyGalleries = {
  pahayagang: gallery('pahayagang', [
    {
      n: 1,
      alt: 'Pahayagang Palanyag logo: a black quill and open-book emblem above the publication name.',
      caption: 'Pahayagang Palanyag logo',
      fit: 'contain',
    },
    {
      n: 2,
      alt: 'Pahayagang Palanyag article page titled “PULO: Tadyang ng San Dionisio” with a blue navigation bar and body text in Filipino.',
      caption: 'Article page — PULO',
    },
    {
      n: 3,
      alt: 'Pahayagang Palanyag page headed “We are looking for contributors” with a call for writers, photographers, and visual artists.',
      caption: 'Call for contributors',
    },
    {
      n: 4,
      alt: 'Pahayagang Palanyag homepage with a blue navigation bar, an introduction to the community journalism initiative, and a stories section.',
      caption: 'Homepage',
    },
  ]).map((image) => ({ ...image, depth: false })),

  enovassador: gallery('enovassador', [
    {
      n: 1,
      alt: 'e:Novators PH event poster with four red-lit speaker portraits and name badges beneath the AWS User Group e:Novators Philippines wordmark.',
      caption: 'Speaker poster',
      fit: 'contain',
    },
    {
      n: 2,
      alt: 'Revo Jalandoni speaking into a microphone beside a projected slide reading “The 15-year-old who dreamed of building solutions.”',
      caption: 'Onboarding talk',
      position: '50% 25%',
    },
    {
      n: 3,
      alt: 'A speaker holding a microphone beside a projected slide reading “help founders and their teams discover efficient and low-risk paths to success,” with audience members seated in the foreground.',
      caption: 'Session slide',
    },
    {
      n: 4,
      alt: 'Wide group photo of e:Novators PH members posing together in a bright event hall.',
      caption: 'Community photo',
    },
    {
      n: 5,
      alt: 'Group selfie of e:Novators attendees crowded on a staircase, many wearing lanyards and making hand signs.',
      caption: 'With attendees',
      position: '50% 30%',
    },
    {
      n: 6,
      alt: 'Two attendees standing on either side of a tall orange e:Novators PH roll-up banner in a glass-walled venue.',
      caption: 'With the e:Novators banner',
      position: '50% 30%',
    },
    {
      n: 7,
      alt: 'Six attendees posing in front of a screen reading “Office Breakout” at an e:Novators PH event.',
      caption: 'Office breakout',
    },
    {
      n: 8,
      alt: 'Three-photo collage labeled 2023, 2025, and 2026 showing Revo with friends across different years.',
      caption: '2023 → 2026',
      fit: 'contain',
    },
    {
      n: 9,
      alt: 'Group selfie of e:Novators attendees in black shirts smiling and making hand signs.',
      caption: 'With the community',
    },
    {
      n: 10,
      alt: 'Revo Jalandoni speaking into a microphone on stage in front of a projected slide with app screens and the text “Community Management.”',
      caption: 'Sharing on stage',
      position: '50% 25%',
    },
    {
      n: 11,
      alt: 'Selfie of four e:Novators attendees smiling indoors, with Revo Jalandoni in front.',
      caption: 'With attendees',
    },
    {
      n: 12,
      alt: 'Attendees seated on sofas and chairs facing a screen in an indoor venue with plants and warm lighting.',
      caption: 'Audience',
    },
    {
      n: 13,
      alt: 'Revo Jalandoni in a black e:Novators shirt standing in front of a screen reading “BRICK BY BRICK.”',
      caption: 'At the venue',
      position: '50% 25%',
    },
    {
      n: 14,
      alt: 'Selfie of four e:Novators attendees smiling together, with Revo Jalandoni on the left.',
      caption: 'With attendees',
    },
    {
      n: 15,
      alt: 'Revo Jalandoni standing on stage beside a projected slide introducing him as a speaker.',
      caption: 'Speaker introduction',
    },
    {
      n: 16,
      alt: 'Flat-lay of an e:Novators Certificate of Recognition for Revo M. Jalandoni beside a black event shirt, lanyard, and stickers.',
      caption: 'Certificate and event kit',
      fit: 'contain',
    },
  ]),

  'qa-tester': gallery('qa-tester', [
    {
      n: 1,
      alt: "Nova's Launchpad “Happening Now” graphic showing five people on stage holding a certificate, framed by partner logos.",
      caption: 'Happening now',
      fit: 'contain',
    },
    {
      n: 2,
      alt: 'A founder presenting on stage beside a projected slide introducing ANSE and its team.',
      caption: 'ANSE pitch',
      position: '50% 25%',
    },
    {
      n: 3,
      alt: "Stage screen displaying the Nova's Launchpad 2026 title with an astronaut mascot riding a rocket.",
      caption: 'Main stage',
      position: '50% 25%',
    },
    {
      n: 4,
      alt: 'A presenter standing on stage in front of a slide titled “iSkolar Products” with university and partner logos.',
      caption: 'iSkolar pitch',
      position: '50% 25%',
    },
    {
      n: 5,
      alt: 'A presenter standing before a projected slide reading “Closing Waste, Creating Value.”',
      caption: 'Closing Waste, Creating Value',
      position: '50% 25%',
    },
    {
      n: 6,
      alt: 'A presenter standing beside a blue slide showing a phone interface and QR code.',
      caption: 'Wika PH pitch',
      position: '50% 25%',
    },
    {
      n: 7,
      alt: "Wide group photo of Nova's Launchpad attendees and organizers gathered in a lecture hall.",
      caption: 'The room',
    },
    {
      n: 8,
      alt: 'A speaker holding a microphone in front of a large slide titled “Wika’s Solutions.”',
      caption: 'Wika PH presentation',
    },
    {
      n: 9,
      alt: 'Group selfie of attendees wearing lanyards in a wood-paneled venue lobby.',
      caption: 'With attendees',
    },
    {
      n: 10,
      alt: 'Revo Jalandoni speaking into a microphone beside a slide reading “Campaign concept: Code Your Break with Nescafe.”',
      caption: 'Sharing on stage',
    },
    {
      n: 11,
      alt: 'Selfie of five attendees around a table with bowls and drinks at a restaurant.',
      caption: 'Dinner after',
    },
    {
      n: 12,
      alt: 'Selfie of Revo Jalandoni and another attendee beside a laptop in a workshop room.',
      caption: 'With a builder',
      position: '50% 25%',
    },
    {
      n: 13,
      alt: 'Group selfie of attendees seated together in a lecture hall.',
      caption: 'With attendees',
    },
    {
      n: 14,
      alt: 'Group photo of attendees gathered around a long restaurant table with food and drinks.',
      caption: 'Group dinner',
    },
    {
      n: 15,
      alt: 'Selfie of Revo Jalandoni and another attendee in black event shirts at the venue.',
      caption: 'With a co-host',
    },
    {
      n: 16,
      alt: 'Revo Jalandoni standing beside a freestanding event sign in a hallway.',
      caption: 'At the venue',
      position: '50% 25%',
    },
    {
      n: 17,
      alt: 'Selfie of three attendees smiling in a conference hallway.',
      caption: 'With attendees',
    },
    {
      n: 18,
      alt: "Group selfie of five attendees posing in front of a Nova's Launchpad backdrop.",
      caption: 'Group photo',
    },
    {
      n: 19,
      alt: 'Outdoor selfie of Revo Jalandoni and another attendee in black shirts beside bamboo plants.',
      caption: 'After the event',
    },
  ]),

  hosting: gallery('hosting', [
    {
      n: 1,
      alt: 'Revo Jalandoni holding a microphone on stage beside a lectern at Build Over Nights.',
      caption: 'Opening remarks',
      position: '50% 25%',
    },
    {
      n: 2,
      alt: 'Revo Jalandoni holding a microphone and raising a sheet of paper while hosting on stage.',
      caption: 'Hosting on stage',
      position: '50% 25%',
    },
    {
      n: 3,
      alt: 'Revo Jalandoni posing with a speaker in a gray blazer and an attendee at Build Over Nights.',
      caption: 'With a speaker',
    },
    {
      n: 4,
      alt: 'A guest holding a certificate beside Revo Jalandoni in front of a Build Over Nights judge slide.',
      caption: 'With a judge',
    },
    {
      n: 5,
      alt: 'Wide group photo of Build Over Nights participants seated and standing in a conference room.',
      caption: 'The room',
    },
    {
      n: 6,
      alt: 'Selfie of Revo Jalandoni and another attendee in a dark shirt during Build Over Nights.',
      caption: 'With an attendee',
    },
    {
      n: 7,
      alt: 'A guest holding a certificate beside Revo Jalandoni holding a microphone in front of a Build Over Nights judge slide.',
      caption: 'Certificate moment',
    },
    {
      n: 8,
      alt: 'Group selfie of seven attendees posing beneath a glowing AWS sign in the venue.',
      caption: 'With participants',
    },
    {
      n: 9,
      alt: 'Revo Jalandoni and Charlote Nano holding microphones on stage in front of a screen naming them as Masters of Ceremony.',
      caption: 'Masters of Ceremony',
    },
    {
      n: 10,
      alt: 'Wall-mounted screen displaying “BON — Build Over Nights: Kiro x Quick Hackathon” with partner logos on a purple background.',
      caption: 'Main screen',
    },
    {
      n: 11,
      alt: 'Revo Jalandoni speaking into a microphone and pointing while hosting on stage.',
      caption: 'Hosting on stage',
    },
    {
      n: 12,
      alt: 'Revo Jalandoni and a co-host holding microphones and papers at a wooden lectern.',
      caption: 'With a co-host',
    },
    {
      n: 13,
      alt: 'Revo Jalandoni striking a wide-armed pose on stage in front of a screen reading “Build Over Nights: Kiro x Quick Hackathon.”',
      caption: 'Main stage',
    },
    {
      n: 14,
      alt: 'Attendees seated along a long table with laptops and food during the overnight build session.',
      caption: 'Builders at work',
    },
    {
      n: 15,
      alt: 'Revo Jalandoni holding a microphone on stage beside a screen naming him as Master of Ceremony.',
      caption: 'On stage',
      position: '50% 25%',
    },
    {
      n: 16,
      alt: 'Revo Jalandoni standing with arms crossed in a dark button-up shirt, watching off-stage.',
      caption: 'Waiting in the wings',
    },
    {
      n: 17,
      alt: 'A guest holding a certificate beside Revo Jalandoni in front of a Build Over Nights judge slide.',
      caption: 'Certificate moment',
    },
  ]),

  scimatech: gallery('scimatech', [
    {
      n: 1,
      alt: 'Bulletin board titled “SciMaTech 2024” displaying Best Booth and A³nnovators posters.',
      caption: 'SciMaTech 2024 board',
      position: '50% 25%',
    },
    {
      n: 2,
      alt: 'Gold Best Booth trophy beside a Certificate of Recognition awarded to A³ Innovators at SciMaTech 2024.',
      caption: 'Best Booth award',
    },
    {
      n: 3,
      alt: 'Revo Jalandoni taking a selfie at the A³ Innovators booth during SciMaTech 2024.',
      caption: 'At the booth',
    },
    {
      n: 4,
      alt: 'Screenshot of a Facebook post congratulating A³nnovators for winning Best Booth at SciMaTech 2024.',
      caption: 'Best Booth announcement',
      fit: 'contain',
    },
    {
      n: 5,
      alt: 'Two A³nnovators members holding their Certificate of Recognition and Best Booth trophy.',
      caption: 'With the trophy',
      position: '50% 30%',
    },
    {
      n: 6,
      alt: 'Three A³nnovators members posing with the Best Booth trophy and certificate during the SciMaTech 2024 awarding ceremony.',
      caption: 'Awarding ceremony',
    },
    {
      n: 7,
      alt: 'Group selfie of A³nnovators members and classmates at the SciMaTech 2024 booth.',
      caption: 'Booth selfie',
      position: '50% 30%',
    },
    {
      n: 8,
      alt: 'Group photo of the A³nnovators team posing in front of their booth banner.',
      caption: 'The team',
    },
  ]),

  'technical-head': gallery('technical-head', [
    {
      n: 1,
      alt: 'Laptop displaying a lighting cue script beside a room lit red during a play rehearsal.',
      caption: 'Lighting cues',
    },
    {
      n: 2,
      alt: 'Two students posing inside a floral “Mr and Mrs” photo booth frame.',
      caption: 'Photo booth',
    },
    {
      n: 3,
      alt: 'A student adjusting a lighting rig under purple stage lights.',
      caption: 'Lighting rig',
      position: '50% 30%',
    },
    {
      n: 4,
      alt: 'Group photo of the cast and crew on stage beneath colored lights.',
      caption: 'Cast and crew',
    },
    {
      n: 5,
      alt: 'Close-up of clamp lamps with blue gels attached to a stand.',
      caption: 'Clamp lamps',
      position: '50% 30%',
    },
    {
      n: 6,
      alt: 'Revo Jalandoni holding a microphone while seated beneath a clamp-lamp lighting rig glowing red.',
      caption: 'On lights',
      position: '50% 30%',
    },
  ]),

  broadway: gallery('broadway', [
    {
      n: 1,
      alt: 'Revo Jalandoni in a dark shirt looking through a camera mounted on a rig.',
      caption: 'Camera rig',
    },
    {
      n: 2,
      alt: 'Three students posing for a selfie, one holding a camera rig overhead.',
      caption: 'With the technicals team',
    },
    {
      n: 3,
      alt: 'Performers rehearsing on a covered court under red, green, and purple lights.',
      caption: 'Rehearsal',
    },
    {
      n: 4,
      alt: 'Students performing a blocking rehearsal under green and red stage lights.',
      caption: 'Blocking',
    },
    {
      n: 5,
      alt: 'High-angle selfie of Revo Jalandoni in a white shirt and lanyard during production preparations.',
      caption: 'Production day',
      position: '50% 30%',
    },
    {
      n: 6,
      alt: 'LED par lights, a power strip, cables, and a speaker on a tiled floor during technical setup.',
      caption: 'Lighting setup',
      position: '50% 40%',
    },
    {
      n: 7,
      alt: 'Selfie of three students in black outfits during the production.',
      caption: 'With the crew',
      position: '50% 30%',
    },
    {
      n: 8,
      alt: 'Group selfie of the technicals team in black outfits with camera gear.',
      caption: 'Technicals team',
      position: '50% 30%',
    },
    {
      n: 9,
      alt: 'A performer in a red-and-black Cruella-inspired costume on stage under red lighting.',
      caption: 'Show night',
    },
    {
      n: 10,
      alt: 'Revo Jalandoni in a brown shirt and white cap with a shoulder bag, standing on a covered walkway.',
      caption: 'Production day',
    },
  ]),

  speaker: gallery('speaker', [
    {
      n: 1,
      alt: 'Buildspace 2.0 Day 2 speaker graphic reading “Future Activities and Opportunities for Collaboration” and “From Zero to e:Novassador,” featuring Revo Jalandoni giving a thumbs-up.',
      caption: 'Day 2 speaker graphic',
      fit: 'contain',
    },
    {
      n: 2,
      alt: 'Screenshot of a Buildspace 2.0 online session with a speaker labeled “Dia Aviles” and a slide titled “Three ways in. You only need one.”',
      caption: 'Session — Dia Aviles',
      fit: 'contain',
    },
    {
      n: 3,
      alt: 'Screenshot of a Buildspace 2.0 online session showing shared slides and a grid of participant video tiles.',
      caption: 'Session screenshots',
      fit: 'contain',
    },
    {
      n: 4,
      alt: 'Screenshot of a Buildspace 2.0 session slide with a community timeline and a grid of speaker tiles.',
      caption: 'Community timeline',
      fit: 'contain',
    },
    {
      n: 5,
      alt: 'Buildspace 2.0 slide titled “Future Activities & Collaboration” above Revo Jalandoni’s Certificate of Recognition.',
      caption: 'Speaker recognition',
      fit: 'contain',
    },
    {
      n: 6,
      alt: 'Screenshot of a Buildspace 2.0 session slide titled “Quoted Speakers” summarizing takeaways.',
      caption: 'Speaker takeaways',
      fit: 'contain',
    },
  ]),

  fwdp: gallery('fwdp', [
    {
      n: 1,
      alt: 'Students gathered around tables and laptops inside a gymnasium during FWDP Community Day.',
      caption: 'At the gym',
    },
    {
      n: 2,
      alt: 'Revo Jalandoni posing with another attendee inside a gymnasium during FWDP Community Day.',
      caption: 'With an attendee',
      position: '50% 20%',
    },
    {
      n: 3,
      alt: 'Six attendees posing in front of CIT WEEK lettering on a whiteboard, framed by the Filipino Web Development Peers banner.',
      caption: 'CIT Week',
    },
    {
      n: 4,
      alt: 'Selfie of attendees seated along a table with paper cups at FWDP Community Day.',
      caption: 'At the table',
    },
    {
      n: 5,
      alt: 'Six attendees posing together inside a gymnasium during FWDP Community Day.',
      caption: 'Group photo',
    },
  ]),

  comday: gallery('comday', [
    {
      n: 1,
      alt: 'Selfie of four attendees smiling in red auditorium seats at AWS Student Community Day Mega Manila 2026.',
      caption: 'In the auditorium',
    },
    {
      n: 2,
      alt: 'Group photo of attendees wearing lanyards in front of the AWS Student Community Day stage screen.',
      caption: 'Group photo',
    },
    {
      n: 3,
      alt: 'Wide group photo of attendees making hand hearts in an auditorium in front of a screen reading “Thank you so much everyone!”',
      caption: 'Auditorium photo',
    },
    {
      n: 4,
      alt: 'Revo Jalandoni and another attendee smiling for a selfie in red auditorium seats.',
      caption: 'With an attendee',
    },
    {
      n: 5,
      alt: 'Three-photo vertical collage from AWS Student Community Day Mega Manila 2026 with a “Thank you so much everyone!” title.',
      caption: 'Photo collage',
      fit: 'contain',
    },
    {
      n: 6,
      alt: 'Five attendees holding a certificate on stage in front of the AWS Student Community Day screen.',
      caption: 'On stage',
      position: '50% 30%',
    },
    {
      n: 7,
      alt: 'Revo Jalandoni giving thumbs-up in front of a screen reading “Thank you so much everyone!”',
      caption: 'Thank you slide',
      position: '50% 25%',
    },
    {
      n: 8,
      alt: 'Two attendees posing on stage steps in front of the AWS Student Community Day screen.',
      caption: 'On stage',
      position: '50% 25%',
    },
    {
      n: 9,
      alt: 'Attendees seated at a table with sticker sheets and lanyards during a community day activity.',
      caption: 'Activity table',
    },
    {
      n: 10,
      alt: 'Selfie of Revo Jalandoni and another attendee in a black cap at the event venue.',
      caption: 'With an attendee',
    },
    {
      n: 11,
      alt: 'Five attendees posing together in front of the AWS Student Community Day stage screen.',
      caption: 'Group photo',
    },
    {
      n: 12,
      alt: 'Flat-lay of event lanyards, badges, sticker sheets, and a blue jacket on a table.',
      caption: 'Event kit',
      fit: 'contain',
    },
    {
      n: 13,
      alt: 'A speaker at a podium during a session on stage.',
      caption: 'Session',
      position: '50% 25%',
    },
    {
      n: 14,
      alt: 'Selfie of Revo Jalandoni and another attendee holding a small red box in the venue hallway.',
      caption: 'With an attendee',
    },
    {
      n: 15,
      alt: 'Selfie of Revo Jalandoni and another attendee in a hallway at the venue.',
      caption: 'With an attendee',
      position: '50% 25%',
    },
    {
      n: 16,
      alt: 'Group selfie of eight attendees wearing lanyards in a venue hallway.',
      caption: 'Group selfie',
    },
    {
      n: 17,
      alt: 'Group selfie of attendees seated together in the auditorium.',
      caption: 'Auditorium selfie',
    },
    {
      n: 18,
      alt: 'Two attendees wearing lanyards posing near glass doors at the venue.',
      caption: 'At the venue',
    },
  ]),

  agentic: gallery('agentic', [
    {
      n: 1,
      alt: 'Participants working on laptops at tables in a workshop room during the Agentic Football Cup.',
      caption: 'Hands-on session',
    },
    {
      n: 2,
      alt: 'Agentic Football Cup 2026 event poster for the AWS User Group Philippines, dated June 12, 2026 at AWS Headquarter, BGC, Taguig.',
      caption: 'Event poster',
      fit: 'contain',
    },
    {
      n: 3,
      alt: 'Selfie of five participants smiling in front of tall windows overlooking high-rise buildings.',
      caption: 'With the team',
    },
    {
      n: 4,
      alt: 'Participants working on laptops displaying code during the Agentic Football Cup workshop.',
      caption: 'Building agents',
    },
    {
      n: 5,
      alt: 'Four participants standing in front of an AWS logo wall at the workshop.',
      caption: 'At AWS',
      position: '50% 25%',
    },
    {
      n: 6,
      alt: 'Participants working at a long table with laptops and a tray of food.',
      caption: 'At the table',
      position: '50% 25%',
    },
    {
      n: 7,
      alt: 'Group selfie of Agentic Football Cup participants, with Revo Jalandoni in front.',
      caption: 'With participants',
    },
    {
      n: 8,
      alt: 'Four participants posing in front of an “Agentic Football Cup” title slide.',
      caption: 'Main stage',
    },
    {
      n: 9,
      alt: 'Revo Jalandoni standing in front of a projected “Agentic Football Cup” title slide.',
      caption: 'Main stage',
      position: '50% 25%',
    },
    {
      n: 10,
      alt: 'Selfie of Revo Jalandoni beside a laptop displaying a terminal and code during the workshop.',
      caption: 'At the laptop',
    },
    {
      n: 11,
      alt: 'Selfie of Revo Jalandoni with two AWS mentors in a bright office.',
      caption: 'With mentors',
    },
    {
      n: 12,
      alt: 'Participants seated at white desks with laptops facing a projected screen in a long workshop room.',
      caption: 'Workshop room',
    },
  ]),

  founders: gallery('founders', [
    {
      n: 1,
      alt: 'Group selfie of Founders Live attendees gathered around a laptop in a bright lounge.',
      caption: 'With attendees',
      position: '50% 25%',
    },
    {
      n: 2,
      alt: 'Three Founders Live attendees seated together in a lounge with a script wall behind them.',
      caption: 'In the audience',
    },
    {
      n: 3,
      alt: 'Audience seated closely while watching a Founders Live session.',
      caption: 'Audience',
    },
    {
      n: 4,
      alt: 'Attendees seated in a warm-lit room watching a Founders Live in Manila session.',
      caption: 'Audience',
    },
    {
      n: 5,
      alt: 'Group photo of Founders Live in Manila attendees posing in front of a curtained wall.',
      caption: 'Group photo',
      position: '50% 25%',
    },
    {
      n: 6,
      alt: 'Revo Jalandoni standing in front of a projected “Founders Live in Manila” title slide.',
      caption: 'On stage',
      position: '50% 25%',
    },
    {
      n: 7,
      alt: 'Group selfie of attendees in a bright venue lounge at Founders Live in Manila.',
      caption: 'Group selfie',
    },
    {
      n: 8,
      alt: 'Wide group photo of attendees and organizers in front of a Founders Live in Manila stage screen.',
      caption: 'Group photo',
    },
    {
      n: 9,
      alt: 'High-angle group selfie of attendees gathered around a table with snacks.',
      caption: 'Around the table',
    },
    {
      n: 10,
      alt: 'Founders Live attendees seated around tables in a warm-lit event space.',
      caption: 'The room',
    },
    {
      n: 11,
      alt: 'A founder presenting on stage in front of a projected slide reading “After Class.”',
      caption: 'Pitch — After Class',
      position: '50% 25%',
    },
    {
      n: 12,
      alt: 'A hand holding a “Founders Live in Manila” photo strip.',
      caption: 'Photo strip',
      fit: 'contain',
    },
    {
      n: 13,
      alt: 'Five founders standing on stage in front of a Founders Live in Manila screen.',
      caption: 'Founders on stage',
    },
    {
      n: 14,
      alt: 'Three attendees seated on chairs on stage in front of a Founders Live backdrop.',
      caption: 'On stage',
      position: '50% 25%',
    },
    {
      n: 15,
      alt: 'Laptop screen displaying a group photo from Founders Live in Manila.',
      caption: 'On the laptop',
      position: '50% 25%',
    },
    {
      n: 16,
      alt: 'Revo Jalandoni posing with another attendee at Founders Live in Manila.',
      caption: 'With an attendee',
      position: '50% 25%',
    },
  ]),
} satisfies Record<string, ImageAsset[]>
