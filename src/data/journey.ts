export interface JourneyChapter {
  id: string;
  stepLabel: string;
  title: string;
  headline: string;
  summary: string;
  highlights: string[];
  focusTag: string;
}

export const JOURNEY_CHAPTERS: JourneyChapter[] = [
  {
    id: 'starting-point',
    stepLabel: 'Chapter 01',
    title: 'Starting Point',
    headline: 'B.Tech Information Technology at Excel Engineering College',
    summary:
      'Began undergraduate studies in Information Technology with a clear commitment to strong academic fundamentals and practical engineering.',
    highlights: [
      'Degree: B.Tech Information Technology',
      'Institution: Excel Engineering College',
      'Current academic standing: 8.76 CGPA · Graduating 2028',
    ],
    focusTag: 'Academic Foundation',
  },
  {
    id: 'foundations',
    stepLabel: 'Chapter 02',
    title: 'Foundations',
    headline: 'Java, SQL, database management and MongoDB',
    summary:
      'Built core programming fluency in Java alongside relational and document data modeling principles.',
    highlights: [
      'Java language fundamentals and structured problem logic',
      'SQL querying and relational DBMS concepts',
      'MongoDB document persistence exploration',
    ],
    focusTag: 'Core Languages & Data',
  },
  {
    id: 'backend',
    stepLabel: 'Chapter 03',
    title: 'Backend',
    headline: 'Services, REST APIs, React and Next.js',
    summary:
      'Connected backend API contracts with frontend interfaces to see how applications communicate reliably end to end.',
    highlights: [
      'Backend engineering fundamentals and request handling',
      'REST API design for structured client–server flow',
      'React and Next.js for full-stack project delivery',
    ],
    focusTag: 'System Architecture',
  },
  {
    id: 'practice',
    stepLabel: 'Chapter 04',
    title: 'Practice',
    headline: '200 completed LeetCode problems',
    summary:
      'Maintained regular algorithmic problem-solving discipline to strengthen logical clarity, data structure selection, and edge-case thinking.',
    highlights: [
      '200 LeetCode problems solved',
      'Focus on clean logic and structured reasoning',
    ],
    focusTag: 'Algorithmic Discipline',
  },
  {
    id: 'certifications',
    stepLabel: 'Chapter 05',
    title: 'Certifications',
    headline: 'NPTEL, Oracle, IBM and HackerRank',
    summary:
      'Extended classroom coursework through structured online certifications and technical assessments across four recognized providers.',
    highlights: [
      'NPTEL — Online certification',
      'Oracle — Course completion',
      'IBM — Certification',
      'HackerRank — Certification',
    ],
    focusTag: 'Verified Learning',
  },
  {
    id: 'building',
    stepLabel: 'Chapter 06',
    title: 'Building',
    headline: 'Ten projects addressing practical problems',
    summary:
      'Applied technical skills across ten distinct project domains spanning AI, public safety, organizational management, and community assistance.',
    highlights: [
      'Citizen & public services: JanaSeva 360 & Public Infrastructure Monitor',
      'Safety & emergency response: Smart Flood Risk Watch & Smart Ambulance Dispatch',
      'Management & community: HR, CampusPulse, Clinic Desk, Food Connect & Trip Assist India',
    ],
    focusTag: 'Practical Software',
  },
  {
    id: 'exploring',
    stepLabel: 'Chapter 07',
    title: 'Exploring',
    headline: 'AI citizen assistance and fake job risk scoring',
    summary:
      'Investigated how intelligent analysis can make public services and job searches safer and more understandable for everyday users.',
    highlights: [
      'AI citizen assistance and scheme discovery in JanaSeva 360',
      '0–100 fake job risk scoring and transparent explanation in FakeGuard AI',
    ],
    focusTag: 'Intelligent Systems',
  },
  {
    id: 'ahead',
    stepLabel: 'Chapter 08',
    title: 'Ahead',
    headline: 'Graduation in 2028 and becoming an industry-ready backend developer',
    summary:
      'Focused on internships, deeper backend engineering rigor, and contributing to scalable, meaningful technology solutions.',
    highlights: [
      'Expected graduation: 2028',
      'Open to backend engineering internships and collaborative software projects',
    ],
    focusTag: 'Career Horizon',
  },
];
