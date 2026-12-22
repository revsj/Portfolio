import type { CertificationGroup, ImageAsset, ToolkitGroup } from './types'

export const about = {
  bio: [
    "I'm Revo Jalandoni, a second-year Bachelor of Science in Information Technology student at Universal College of Parañaque, expected to graduate in March 2028.",
    "As a front-end developer, I've built websites through freelance and volunteer work using React JS, Tailwind CSS, and Bootstrap. I love connecting students with learning opportunities, workshops, and mentorship — and using technology to solve real-world problems.",
  ],
  values: ['Consistency', 'Collaboration', 'Continuous learning', 'Growing together'],
  education: {
    qualification: 'BS Information Technology',
    institution: 'Universal College of Parañaque',
    note: 'June 2025 – March 2028 · Expected graduation March 2028',
  },
  philosophy:
    "Document the things you love. Share what you learn. Start before you're ready, experiment, and let your experiences tell your story.",
} as const

/** Portraits shown as a two-slide gallery beside the bio. */
export const aboutPortraits: ImageAsset[] = [
  {
    src: '/portrait.webp',
    alt: 'Revo Jalandoni smiling while speaking into a microphone and holding up a sheet of paper during an event program.',
  },
  {
    src: '/images/about/portrait-side.webp',
    alt: 'Revo Jalandoni in a dark button-down shirt and tie with his arms crossed, looking to the side against brown acoustic wall panels.',
    position: '72% 35%',
  },
]

/**
 * Technologies are grouped honestly by level of exposure, from completed
 * projects through workshops, working knowledge, and in-training topics.
 */
export const toolkit: ToolkitGroup[] = [
  {
    label: 'Used in completed projects',
    note: 'Websites, apps & coursework',
    rows: [
      {
        items: [
          'React JS',
          'Vite',
          'Tailwind CSS',
          'Bootstrap',
          'HTML',
          'CSS',
          'JavaScript',
          'Responsive Web Design',
          'Supabase',
          'C#',
          'Windows Forms',
          'Microsoft Access',
          'Vercel',
          'Git',
          'GitHub',
        ],
      },
    ],
  },
  {
    label: 'Workshop exposure',
    rows: [{ items: ['Amazon Bedrock AgentCore', 'AI-assisted development via OpenCode'] }],
  },
  {
    label: 'Working knowledge',
    rows: [{ items: ['PostgreSQL'] }],
  },
  {
    label: 'In training',
    rows: [{ items: ['Cisco Packet Tracer', 'Enterprise networking fundamentals'] }],
  },
  {
    label: 'Working style',
    rows: [
      {
        items: [
          'Team Collaboration',
          'Problem Solving',
          'Leadership',
          'Communication',
          'Initiative',
          'Adaptability',
          'Project Coordination',
        ],
      },
    ],
  },
  {
    label: 'Community & creative',
    rows: [
      {
        items: [
          'Campaign planning',
          'Content strategy',
          'Partnership coordination',
          'Community engagement',
          'Content creation',
          'Event documentation',
          'Video storytelling',
          'Public speaking & hosting',
        ],
      },
    ],
  },
]

/** Certifications and recognition, each paired with its certificate image. */
export const certifications: CertificationGroup[] = [
  {
    source: 'NASA Space Apps Challenge',
    items: [
      {
        title: 'Galactic Problem Solver',
        date: 'November 14–15, 2026',
        image: {
          src: '/images/certificates/nasa-galactic-problem-solver.webp',
          alt: 'NASA Space Apps Challenge certificate naming Revo Jalandoni a Galactic Problem Solver for the 2026 challenge, dated November 14–15, 2026.',
        },
      },
    ],
  },
  {
    source: 'AWS Learning Club Polar',
    items: [
      {
        title: 'Designing User-Centered Experiences: UI/UX Fundamentals',
        date: 'June 6, 2026',
        image: {
          src: '/images/certificates/aws-polar-ui-ux-fundamentals.webp',
          alt: 'AWS Learning Club – Polar Certificate of Participation awarded to Revo M. Jalandoni for the Designing User-Centered Experiences: UI/UX Fundamentals session, dated June 6, 2026.',
        },
      },
    ],
  },
  {
    source: 'AWS User Group e:Novators Philippines',
    items: [
      {
        title: 'Passionate Advocacy and Exceptional Leadership — Build & Connect',
        date: 'May 31, 2026',
        image: {
          src: '/images/certificates/enovators-leadership-build-and-connect.webp',
          alt: 'e:Novators Certificate of Recognition presented to Revo M. Jalandoni for passionate advocacy and exceptional leadership as an e:Novassador during Build & Connect, dated May 31, 2026.',
        },
      },
      {
        title: 'Passionate Advocacy and Exceptional Leadership — re<Wind 2026',
        date: 'December 13, 2026',
        image: {
          src: '/images/certificates/enovators-leadership-rewind-2026.webp',
          alt: 'e:Novators Certificate of Recognition presented to Revo Jalandoni for dedicated service, passionate advocacy, and exceptional leadership as an e:Novassador during re<Wind 2026, dated December 13, 2026.',
        },
      },
      {
        title: 'Rising e:Novassador — re<Wind 2026',
        date: 'December 13, 2026',
        image: {
          src: '/images/certificates/enovators-rising-enovassador.webp',
          alt: 'e:Novators Certificate of Award presented to Revo Jalandoni as a Rising e:Novassador during re<Wind 2026, dated December 13, 2026.',
        },
      },
      {
        title: 'Speaker Recognition — Buildspace 2.0',
        date: 'November 15, 2026',
        image: {
          src: '/images/certificates/buildspace-2-0-speaker.webp',
          alt: "e:Novators Certificate of Recognition presented to Revo Marcial Jalandoni as a speaker at BuildSpace 2.0, with the theme 'Start-Up Launchpad: From Ideas to Impact.'",
        },
      },
    ],
  },
  {
    source: 'Cisco Networking Academy',
    items: [
      {
        title: 'Introduction to Modern AI',
        date: 'December 18, 2026',
        image: {
          src: '/images/certificates/cisco-introduction-to-modern-ai.webp',
          alt: 'Cisco Networking Academy Certificate of Course Completion awarded to Revo Jalandoni for the Introduction to Modern AI course, issued December 18, 2026.',
        },
      },
    ],
  },
  {
    source: 'Microsoft Learn',
    items: [
      {
        title: 'Get started with React',
        date: 'June 19, 2025',
        image: {
          src: '/images/certificates/microsoft-get-started-with-react.webp',
          alt: 'Microsoft certificate of completion awarded to Revo Jalandoni for Get started with React, dated June 19, 2025.',
        },
      },
      {
        title: 'Web Development for Beginners',
        date: 'July 12, 2024',
        image: {
          src: '/images/certificates/microsoft-web-development-for-beginners.webp',
          alt: 'Microsoft certificate of completion awarded to Revo Jalandoni for Web Development for Beginners, dated July 12, 2024.',
        },
      },
      {
        title: 'Using GitHub Copilot with JavaScript',
        date: 'July 12, 2024',
        image: {
          src: '/images/certificates/microsoft-github-copilot-with-javascript.webp',
          alt: 'Microsoft certificate of completion awarded to Revo Jalandoni for Using GitHub Copilot with JavaScript, dated July 12, 2024.',
        },
      },
      {
        title: 'JavaScript Arrays and Loops',
        date: 'July 2, 2024',
        image: {
          src: '/images/certificates/microsoft-javascript-arrays-and-loops.webp',
          alt: 'Microsoft certificate of completion awarded to Revo Jalandoni for JavaScript Arrays and Loops, dated July 2, 2024.',
        },
      },
      {
        title: 'Decisions with JavaScript',
        date: 'June 6, 2024',
        image: {
          src: '/images/certificates/microsoft-decisions-with-javascript.webp',
          alt: 'Microsoft certificate of completion awarded to Revo Jalandoni for Decisions with JavaScript, dated June 6, 2024.',
        },
      },
      {
        title: 'Create Modular Code by Using Functions in JavaScript',
        date: 'June 1, 2024',
        image: {
          src: '/images/certificates/microsoft-modular-code-with-functions.webp',
          alt: 'Microsoft certificate of completion awarded to Revo Jalandoni for Create Modular Code by Using Functions in JavaScript, dated June 1, 2024.',
        },
      },
      {
        title: 'JavaScript Variables and Data Types',
        date: 'May 30, 2024',
        image: {
          src: '/images/certificates/microsoft-javascript-variables-and-data-types.webp',
          alt: 'Microsoft certificate of completion awarded to Revo Jalandoni for JavaScript Variables and Data Types, dated May 30, 2024.',
        },
      },
      {
        title: 'Learn the Basics of Web Accessibility',
        date: 'May 28, 2024',
        image: {
          src: '/images/certificates/microsoft-web-accessibility-basics.webp',
          alt: 'Microsoft certificate of completion awarded to Revo Jalandoni for Learn the Basics of Web Accessibility, dated May 28, 2024.',
        },
      },
      {
        title: 'Introduction to GitHub',
        date: 'May 28, 2024',
        image: {
          src: '/images/certificates/microsoft-introduction-to-github.webp',
          alt: 'Microsoft certificate of completion awarded to Revo Jalandoni for Introduction to GitHub, dated May 28, 2024.',
        },
      },
      {
        title: 'Introduction to Programming',
        date: 'May 28, 2024',
        image: {
          src: '/images/certificates/microsoft-introduction-to-programming.webp',
          alt: 'Microsoft certificate of completion awarded to Revo Jalandoni for Introduction to Programming, dated May 28, 2024.',
        },
      },
      {
        title: 'Introduction to Visual Studio Code',
        date: 'May 14, 2024',
        image: {
          src: '/images/certificates/microsoft-introduction-to-vs-code.webp',
          alt: 'Microsoft certificate of completion awarded to Revo Jalandoni for Introduction to Visual Studio Code, dated May 14, 2024.',
        },
      },
    ],
  },
]
