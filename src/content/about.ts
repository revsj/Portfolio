import type { CertificationGroup, ToolkitGroup } from './types'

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

/** Certifications and recognition from Revo's brief — shown compactly in About. */
export const certifications: CertificationGroup[] = [
  {
    source: 'NASA Space Apps Challenge',
    items: ['Galactic Problem Solver'],
  },
  {
    source: 'AWS Learning Club Polar',
    items: ['Online Workshop 1: Designing User-Centered Experiences — UI/UX Fundamentals'],
  },
  {
    source: 'AWS User Group e:Novators Philippines',
    items: [
      'Rising e:Novassador — re<Wind 2026',
      'Passionate Advocacy and Exceptional Leadership — Build & Connect and re<Wind 2026',
    ],
  },
  {
    source: 'Microsoft Learn',
    items: [
      'Web Development for Beginners',
      'GitHub Copilot with JavaScript',
      'JavaScript Arrays and Loops',
      'Decisions with JavaScript',
      'Modular Code by Using Functions in JavaScript',
      'JavaScript Variables and Data Types',
      'Learn the Basics of Web Accessibility',
      'Introduction to GitHub',
      'Introduction to Programming Using JavaScript',
      'Introduction to Visual Studio Code',
    ],
  },
]
