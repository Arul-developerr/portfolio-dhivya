export interface MetricItem {
  id: string;
  value: number;
  decimals: number;
  suffix?: string;
  label: string;
  caption: string;
}

export interface SocialLinkItem {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  url: string; // Empty string indicates not yet configured
  handleText?: string;
}

export const PROFILE = {
  fullName: 'Dhivyadharshini Ramesh',
  firstName: 'Dhivyadharshini',
  lastName: 'Ramesh',
  monogram: 'DR',
  professionalTitle: 'Aspiring Backend Developer',
  brandHeadline: 'Building systems that matter.',
  supportingText:
    'Developing meaningful digital solutions through Java, backend engineering, databases and intelligent applications.',
  location: 'Mayiladuthurai, Tamil Nadu, India',
  education: {
    degree: 'B.Tech Information Technology',
    institution: 'Excel Engineering College',
    expectedGraduation: '2028',
    cgpa: '8.76',
    cgpaNumeric: 8.76,
  },
  careerObjective:
    'Become an industry-ready backend developer and contribute to scalable, meaningful technology solutions.',
  professionalSummary:
    'Dhivyadharshini is a B.Tech Information Technology student passionate about backend development and practical software solutions. She is exploring Java, SQL, REST APIs, database management and intelligent applications. Her interests include building reliable systems, problem solving and developing software that addresses real-world challenges.',
  aboutStatement: 'Learning to build the back end of useful things.',
  aboutNarrative:
    'I am a B.Tech Information Technology student passionate about backend development and building practical software solutions. I enjoy exploring Java, SQL, REST APIs, database management and intelligent applications. My goal is to become an industry-ready backend developer and contribute to building scalable and impactful technology solutions.',
  engineeringInterests: [
    'Java development',
    'Backend engineering',
    'Databases & DBMS',
    'REST APIs',
    'AI applications',
    'Algorithmic problem solving',
  ],
  // Configurable assets & links: keep blank unless genuine files/destinations are provided
  portraitUrl: '',
  resumePdfUrl: '',
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT ?? '',
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      url: import.meta.env.VITE_GITHUB_URL ?? '',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: import.meta.env.VITE_LINKEDIN_URL ?? '',
    },
    {
      id: 'email',
      label: 'Email',
      url: import.meta.env.VITE_CONTACT_EMAIL
        ? `mailto:${import.meta.env.VITE_CONTACT_EMAIL}`
        : '',
    },
  ] as SocialLinkItem[],
  metrics: [
    {
      id: 'projects',
      value: 10,
      decimals: 0,
      label: 'Projects Built',
      caption: 'Across AI, Public Safety, Management, and Community',
    },
    {
      id: 'leetcode',
      value: 200,
      decimals: 0,
      label: 'LeetCode Problems Solved',
      caption: 'Regular problem solving to sharpen core logic',
    },
    {
      id: 'cgpa',
      value: 8.76,
      decimals: 2,
      label: 'Current CGPA',
      caption: 'B.Tech Information Technology · Excel Engineering College',
    },
    {
      id: 'certifications',
      value: 4,
      decimals: 0,
      label: 'Certification Providers',
      caption: 'NPTEL, Oracle, IBM, and HackerRank',
    },
  ] as MetricItem[],
} as const;

export function buildResumePlainText(
  projectNames: string[],
  skillLabels: string[],
  certificationNames: string[],
): string {
  return [
    PROFILE.fullName,
    PROFILE.professionalTitle,
    PROFILE.location,
    '',
    'CAREER OBJECTIVE',
    PROFILE.careerObjective,
    '',
    'SUMMARY',
    PROFILE.professionalSummary,
    '',
    'EDUCATION',
    `${PROFILE.education.degree} — ${PROFILE.education.institution}`,
    `Expected Graduation: ${PROFILE.education.expectedGraduation} | Current CGPA: ${PROFILE.education.cgpa}`,
    '',
    'TECHNICAL SKILLS',
    skillLabels.join(', '),
    '',
    'PROBLEM SOLVING',
    '200 LeetCode problems solved',
    '',
    'CERTIFICATIONS',
    certificationNames.join(', '),
    '',
    'PROJECTS (10)',
    projectNames.map((name, idx) => `${idx + 1}. ${name}`).join('\n'),
  ].join('\n');
}
