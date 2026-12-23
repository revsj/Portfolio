import type { CertificationGroup, ToolkitGroup } from './types'

export const about = {
  bio: [
    "Through freelance and volunteer work, I've built websites with React JS, Tailwind CSS, and Bootstrap.",
    'I care about connecting students with learning opportunities, workshops, and mentorship, and using technology to solve real-world problems.',
  ],
  philosophy:
    "Document the things you love. Share what you learn. Start before you're ready, experiment, and let your experiences tell your story.",
  values: ['Collaboration', 'Continuous learning', 'Growing together'],
  education: {
    qualification: 'BS Information Technology',
    institution: 'Universal College of Parañaque',
    note: 'June 2025 – March 2028 · Expected graduation March 2028',
  },
} as const

/** Toolkit grouped by project use, current learning, and community practice. */
export const toolkit: ToolkitGroup[] = [
  {
    label: 'Built With',
    rows: [
      {
        items: [
          'React',
          'Vite',
          'Tailwind CSS',
          'Bootstrap',
          'HTML',
          'CSS',
          'JavaScript',
          'Responsive Design',
          'Supabase',
          'C#',
          'Windows Forms',
          'Microsoft Access',
          'Vercel',
          'Git & GitHub',
        ],
      },
    ],
  },
  {
    label: 'Learning & Familiar With',
    rows: [
      {
        items: [
          'PostgreSQL',
          'Amazon Bedrock AgentCore',
          'AI-Assisted Development (OpenCode, ollama, codex)',
          'Large Language Models (LLMs)',
          'Machine Learning',
          'Modern AI (Cisco)',
          'Cisco Packet Tracer',
          'Enterprise Networking Fundamentals',
        ],
      },
    ],
  },
  {
    label: 'Leadership & Community',
    rows: [
      {
        items: [
          'Leadership',
          'Team Collaboration',
          'Problem Solving',
          'Adaptability',
          'Project & Partnership Coordination',
          'Campaign Planning',
          'Content Strategy & Creation',
          'Community Engagement',
          'Event Documentation',
          'Video Storytelling',
          'Public Speaking & Hosting',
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
