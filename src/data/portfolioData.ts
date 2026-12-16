import { PROJECTS } from './projects';

export interface SkillItem {
  id: string;
  name: string;
  group: 'Programming' | 'Backend' | 'Databases' | 'Frontend' | 'Additional Areas';
  focusTag: string;
  summary: string;
  tone: 'orchid' | 'lavender' | 'peach' | 'gold';
}

export interface TimelineItem {
  id: string;
  type: 'experience' | 'education';
  kicker: string;
  title: string;
  description: string;
  meta: string;
}

export interface JourneyChapter {
  id: string;
  chapter: string;
  label: string;
  title: string;
  summary: string;
  highlights: string[];
}

export interface CertificateItem {
  id: string;
  provider: string;
  credentialType: string;
  description: string;
  imageUrl: string;
}

export const PORTFOLIO_DATA = {
  owner: {
    name: 'Dhivyadharshini Ramesh',
    firstName: 'Dhivyadharshini',
    lastName: 'Ramesh',
    monogram: 'DR',
    role: 'Aspiring Backend Developer',
    rotatingRoles: [
      'Aspiring Backend Developer',
      'Java & SQL Explorer',
      'REST API & DBMS Student',
      'AI Systems Builder',
    ],
    location: 'Mayiladuthurai, Tamil Nadu, India',
    taglineBeforeItalic: 'Ideas into',
    taglineItalic: 'working',
    taglineAfterItalic: 'systems',
    heroDescription:
      'Developing meaningful digital solutions through backend engineering, Java, databases, and intelligent applications.',
    portraitUrl: '',
    resumePdfUrl: '',
  },

  about: {
    doorPrompt: 'Scroll to open the door',
    storyHeading: 'Learning to build the back end of useful things.',
    bio: 'I am a B.Tech Information Technology student passionate about backend development and building practical software solutions. I enjoy exploring Java, SQL, REST APIs, database management and intelligent applications. My goal is to become an industry-ready backend developer and contribute to building scalable and impactful technology solutions.',
    careerObjective:
      'Become an industry-ready backend developer and contribute to scalable, meaningful technology solutions.',
    strengths: [
      {
        title: 'Backend Logic & Data Focus',
        detail:
          'Exploring Java, SQL, REST APIs, DBMS, and MongoDB to build structured, reliable server-side workflows.',
      },
      {
        title: 'Consistent Problem Solving',
        detail:
          'Completed 200 LeetCode problems to strengthen algorithmic reasoning and edge-case thinking.',
      },
      {
        title: 'Practical Full-Stack Delivery',
        detail:
          'Applied React and Next.js alongside AI assistance and risk scoring across 10 diverse project concepts.',
      },
    ],
    facts: [
      { label: 'Studying', value: 'B.Tech Information Technology' },
      { label: 'College', value: 'Excel Engineering College' },
      { label: 'Graduating', value: '2028' },
      { label: 'Current CGPA', value: '8.76' },
      { label: 'LeetCode Solved', value: '200 Problems' },
      { label: 'Location', value: 'Mayiladuthurai, Tamil Nadu, India' },
    ],
  },

  skills: [
    {
      id: 'java',
      name: 'Java',
      group: 'Programming',
      focusTag: 'Primary Language',
      summary: 'Object-oriented programming, data structures, and backend application logic.',
      tone: 'orchid',
    },
    {
      id: 'sql',
      name: 'SQL',
      group: 'Programming',
      focusTag: 'Querying & Schemas',
      summary: 'Relational queries, schema design, joins, and structured data persistence.',
      tone: 'lavender',
    },
    {
      id: 'backend',
      name: 'Backend',
      group: 'Backend',
      focusTag: 'Core Track',
      summary: 'Server-side request handling, validation, business logic, and data flow.',
      tone: 'peach',
    },
    {
      id: 'rest-apis',
      name: 'REST APIs',
      group: 'Backend',
      focusTag: 'Service Contracts',
      summary: 'Resource-oriented HTTP endpoints and structured JSON client–server communication.',
      tone: 'gold',
    },
    {
      id: 'dbms',
      name: 'DBMS',
      group: 'Backend',
      focusTag: 'Data Foundations',
      summary: 'Database management fundamentals: normalization, keys, and integrity.',
      tone: 'orchid',
    },
    {
      id: 'mongodb',
      name: 'MongoDB',
      group: 'Databases',
      focusTag: 'Document Store',
      summary: 'NoSQL document persistence paired with relational data workflows.',
      tone: 'lavender',
    },
    {
      id: 'react',
      name: 'React',
      group: 'Frontend',
      focusTag: 'UI Interfaces',
      summary: 'Component-based web views consuming structured backend APIs.',
      tone: 'peach',
    },
    {
      id: 'nextjs',
      name: 'Next.js',
      group: 'Frontend',
      focusTag: 'Full-Stack React',
      summary: 'Routing and full-stack integration used in FakeGuard AI.',
      tone: 'gold',
    },
    {
      id: 'ai-apps',
      name: 'AI apps',
      group: 'Additional Areas',
      focusTag: 'Applied Intelligence',
      summary: 'Citizen assistance and 0–100 fake job risk scoring workflows.',
      tone: 'orchid',
    },
    {
      id: 'problem-solving',
      name: 'Problem solving',
      group: 'Additional Areas',
      focusTag: '200 LeetCode Solved',
      summary: 'Consistent algorithmic problem solving and logical debugging.',
      tone: 'lavender',
    },
  ] as SkillItem[],

  timeline: [
    {
      id: 'exp-janaseva',
      type: 'experience',
      kicker: 'AI Project',
      title: 'JanaSeva 360',
      description:
        'A platform that helps citizens work with government services—AI citizen assistant, scheme finder, automatic complaint escalation, community verification, feedback, and deadline alerts.',
      meta: 'Featured Project · AI',
    },
    {
      id: 'exp-fakeguard',
      type: 'experience',
      kicker: 'AI Project',
      title: 'FakeGuard AI',
      description:
        'Job post analysis with a 0–100 risk score and transparent risk explanation built with React, Next.js, MongoDB, and SQL.',
      meta: 'Ref: ai-fake-job-detector-project-x1c2',
    },
    {
      id: 'exp-flood',
      type: 'experience',
      kicker: 'Public Safety Project',
      title: 'Smart Flood Risk Watch',
      description:
        'Flood risk monitoring, visual risk summaries, and alert notifications.',
      meta: 'Featured Project · Public Safety',
    },
    {
      id: 'edu-btech',
      type: 'education',
      kicker: 'Graduating 2028',
      title: 'B.Tech Information Technology',
      description:
        'Studying at Excel Engineering College with a strong focus on software engineering and backend foundations.',
      meta: 'Excel Engineering College · CGPA 8.76',
    },
  ] as TimelineItem[],

  journey: [
    {
      id: 'starting-point',
      chapter: '01',
      label: 'Chapter 1 · Starting point',
      title: 'B.Tech Information Technology',
      summary: 'Studying at Excel Engineering College.',
      highlights: ['Graduation year: 2028', 'Current CGPA: 8.76'],
    },
    {
      id: 'foundations',
      chapter: '02',
      label: 'Chapter 2 · Foundations',
      title: 'Java and databases',
      summary: 'The base built for backend engineering work.',
      highlights: ['Java development', 'SQL and database management', 'MongoDB'],
    },
    {
      id: 'backend',
      chapter: '03',
      label: 'Chapter 3 · Backend',
      title: 'Services and REST APIs',
      summary: 'How applications communicate across services and data tiers.',
      highlights: ['Backend engineering', 'REST APIs', 'React and Next.js on the front'],
    },
    {
      id: 'practice',
      chapter: '04',
      label: 'Chapter 4 · Practice',
      title: '200 LeetCode problems',
      summary: 'Regular problem solving to sharpen logic.',
      highlights: ['200 problems finished'],
    },
    {
      id: 'certifications',
      chapter: '05',
      label: 'Chapter 5 · Certifications',
      title: 'Learning beyond class',
      summary: 'Online courses and technical certificates.',
      highlights: ['NPTEL', 'Oracle course completion', 'IBM', 'HackerRank'],
    },
    {
      id: 'building',
      chapter: '06',
      label: 'Chapter 6 · Building',
      title: 'Ten projects',
      summary: 'Ideas aimed at practical everyday problems.',
      highlights: [
        'Citizen services: JanaSeva 360',
        'Job safety: FakeGuard AI',
        'Public safety: flood watch & ambulance dispatch',
        'Campus, HR, clinic & community systems',
      ],
    },
    {
      id: 'exploring',
      chapter: '07',
      label: 'Chapter 7 · Exploring',
      title: 'Intelligent applications',
      summary: 'Adding AI capabilities to useful software.',
      highlights: ['AI citizen assistant', 'Fake job risk scoring (0–100)'],
    },
    {
      id: 'ahead',
      chapter: '08',
      label: 'Next · Ahead',
      title: 'Industry-ready backend developer',
      summary: 'Contribute to scalable and meaningful technology.',
      highlights: ['Graduate in 2028', 'Work as a backend developer'],
    },
  ] as JourneyChapter[],

  achievements: {
    metrics: [
      { id: 'cgpa', target: 8.76, decimals: 2, label: 'Current CGPA', detail: 'B.Tech IT · Excel Engineering College' },
      { id: 'leetcode', target: 200, decimals: 0, label: 'LeetCode Solved', detail: 'Algorithmic problem solving' },
      { id: 'projects', target: PROJECTS.length, decimals: 0, label: 'Projects Built', detail: 'AI, Public Safety, Management & Community' },
      { id: 'certs', target: 4, decimals: 0, label: 'Certification Providers', detail: 'NPTEL, Oracle, IBM & HackerRank' },
    ],
    certificates: [
      {
        id: 'nptel',
        provider: 'NPTEL',
        credentialType: 'Online certification',
        description: 'Completed NPTEL online certification coursework.',
        imageUrl: '',
      },
      {
        id: 'oracle',
        provider: 'Oracle',
        credentialType: 'Course completion',
        description: 'Completed Oracle technical course completion program.',
        imageUrl: '',
      },
      {
        id: 'ibm',
        provider: 'IBM',
        credentialType: 'Certification',
        description: 'Earned IBM certification.',
        imageUrl: '',
      },
      {
        id: 'hackerrank',
        provider: 'HackerRank',
        credentialType: 'Certification',
        description: 'Earned HackerRank certification.',
        imageUrl: '',
      },
    ] as CertificateItem[],
  },

  contact: {
    heading: "Let's build something meaningful.",
    subheading:
      'Open to backend engineering internships, technical discussions, and practical software collaborations.',
    email: import.meta.env.VITE_CONTACT_EMAIL ?? '',
    linkedin: import.meta.env.VITE_LINKEDIN_URL ?? '',
    github: import.meta.env.VITE_GITHUB_URL ?? '',
    formEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT ?? '',
  },
} as const;

export function buildResumeText(): string {
  const { owner, about, skills, achievements } = PORTFOLIO_DATA;
  return [
    owner.name,
    owner.role,
    owner.location,
    '',
    'CAREER OBJECTIVE',
    about.careerObjective,
    '',
    'EDUCATION',
    'B.Tech Information Technology — Excel Engineering College (Graduating 2028, CGPA 8.76)',
    '',
    'SKILLS',
    skills.map((s) => s.name).join(', '),
    '',
    'PROBLEM SOLVING',
    '200 LeetCode problems solved',
    '',
    'CERTIFICATIONS',
    achievements.certificates.map((c) => `${c.provider} (${c.credentialType})`).join(', '),
    '',
    'PROJECTS (10)',
    PROJECTS.map((p, i) => `${i + 1}. ${p.title} — ${p.description}`).join('\n'),
  ].join('\n');
}
