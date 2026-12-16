/**
 * ============================================================================
 * CENTRALIZED PROJECT DATA (projects.ts)
 * ============================================================================
 * Edit or add projects here. Keep `links.github` and `links.live` empty ("")
 * when no verified URL exists yet; the UI displays honest placeholders.
 * Image paths point to 1600x1000 covers and 800x500 thumbnails in /public/projects/.
 * ============================================================================
 */

export type ProjectCategory = 'AI' | 'Public Safety' | 'Management' | 'Community';

export interface ProjectItem {
  slug: string;
  index: number;
  title: string;
  description: string;
  category: ProjectCategory;
  featured: boolean;
  tech: string[];
  links: {
    github: string;
    live: string;
  };
  coverImage: string;
  thumbImage: string;
  problem: string;
  solution: string;
  role: string;
  features: string[];
  referenceId?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'janaseva-360',
    index: 1,
    title: 'JanaSeva 360',
    description: 'AI-powered citizen–government assistance platform.',
    category: 'AI',
    featured: true,
    tech: [],
    links: { github: '', live: '' },
    coverImage: '/projects/janaseva-360-cover.webp',
    thumbImage: '/projects/janaseva-360-thumb.webp',
    problem:
      'Citizens frequently struggle to discover eligible public schemes, track government deadlines, and route unresolved civic complaints transparently.',
    solution:
      'Brings together AI-powered citizen guidance, scheme discovery, automatic complaint escalation, community verification, deadline alerts, and citizen feedback in one platform.',
    role: 'Student Developer & System Designer',
    features: [
      'AI citizen assistant',
      'Government scheme finder',
      'Automatic complaint escalation',
      'Community issue verification',
      'Citizen satisfaction and feedback',
      'Government deadline alerts',
    ],
  },
  {
    slug: 'fakeguard-ai',
    index: 2,
    title: 'FakeGuard AI',
    description: 'AI-based fake job detection system.',
    category: 'AI',
    featured: true,
    tech: ['React', 'Next.js', 'MongoDB', 'SQL'],
    links: { github: '', live: '' },
    coverImage: '/projects/fakeguard-ai-cover.webp',
    thumbImage: '/projects/fakeguard-ai-thumb.webp',
    problem:
      'Job applicants—especially students and fresh graduates—encounter deceptive job postings that require clear risk screening before sharing personal details.',
    solution:
      'Analyzes job descriptions systematically, identifies fraudulent indicators, computes a 0–100 risk score, and surfaces transparent risk explanations.',
    role: 'Full-Stack & Risk Logic Developer',
    features: [
      'Job description analysis',
      'Fake job detection',
      'Risk score ranging from 0 to 100',
      'Risk explanation',
    ],
    referenceId: 'ai-fake-job-detector-project-x1c2',
  },
  {
    slug: 'smart-flood-risk-watch',
    index: 3,
    title: 'Smart Flood Risk Watch',
    description: 'Flood monitoring and risk alert system.',
    category: 'Public Safety',
    featured: true,
    tech: [],
    links: { github: '', live: '' },
    coverImage: '/projects/smart-flood-risk-watch-cover.webp',
    thumbImage: '/projects/smart-flood-risk-watch-thumb.webp',
    problem:
      'Communities in flood-prone zones benefit from timely risk visibility and structured warning alerts before water levels escalate.',
    solution:
      'Delivers focused flood risk monitoring, visual risk summaries, and timely alert notifications for public preparedness.',
    role: 'Student Developer & System Designer',
    features: ['Flood risk monitoring', 'Risk visualization', 'Alert notifications'],
  },
  {
    slug: 'hr-employee-management-system',
    index: 4,
    title: 'HR Employee Management System',
    description: 'Employee data and workforce management system.',
    category: 'Management',
    featured: false,
    tech: [],
    links: { github: '', live: '' },
    coverImage: '/projects/hr-employee-management-system-cover.webp',
    thumbImage: '/projects/hr-employee-management-system-thumb.webp',
    problem:
      'Organizations need structured, consistent employee records and workforce workflows instead of fragmented manual spreadsheets.',
    solution:
      'Centralizes employee profiles and workforce administration into an organized management workflow.',
    role: 'Student Developer',
    features: [],
  },
  {
    slug: 'campuspulse',
    index: 5,
    title: 'CampusPulse',
    description: 'Smart campus management platform.',
    category: 'Management',
    featured: false,
    tech: [],
    links: { github: '', live: '' },
    coverImage: '/projects/campuspulse-cover.webp',
    thumbImage: '/projects/campuspulse-thumb.webp',
    problem:
      'Academic campuses coordinate notices, student schedules, and operational workflows that benefit from unified digital coordination.',
    solution:
      'Consolidates campus coordination workflows into a clean, smart campus management platform.',
    role: 'Student Developer',
    features: [],
  },
  {
    slug: 'smart-ambulance-dispatch',
    index: 6,
    title: 'Smart Ambulance Dispatch',
    description: 'Intelligent emergency ambulance coordination system.',
    category: 'Public Safety',
    featured: false,
    tech: [],
    links: { github: '', live: '' },
    coverImage: '/projects/smart-ambulance-dispatch-cover.webp',
    thumbImage: '/projects/smart-ambulance-dispatch-thumb.webp',
    problem:
      'Emergency medical response slows down when vehicle coordination and dispatch tracking rely on disconnected communication.',
    solution:
      'Supports intelligent emergency ambulance coordination and response tracking.',
    role: 'Student Developer',
    features: [],
  },
  {
    slug: 'public-infrastructure-monitor',
    index: 7,
    title: 'Public Infrastructure Monitor',
    description: 'Public infrastructure issue monitoring system.',
    category: 'Public Safety',
    featured: false,
    tech: [],
    links: { github: '', live: '' },
    coverImage: '/projects/public-infrastructure-monitor-cover.webp',
    thumbImage: '/projects/public-infrastructure-monitor-thumb.webp',
    problem:
      'Public roads, lighting, and civic facilities degrade faster when reported defects lack clear status tracking.',
    solution:
      'Enables structured reporting and status monitoring for public infrastructure issues.',
    role: 'Student Developer',
    features: [],
  },
  {
    slug: 'clinic-appointment-desk',
    index: 8,
    title: 'Clinic Appointment Desk',
    description: 'Online clinic appointment management system.',
    category: 'Management',
    featured: false,
    tech: [],
    links: { github: '', live: '' },
    coverImage: '/projects/clinic-appointment-desk-cover.webp',
    thumbImage: '/projects/clinic-appointment-desk-thumb.webp',
    problem:
      'Manual clinic scheduling introduces overlapping bookings and unpredictable waiting times for patients and clinic staff.',
    solution:
      'Organizes online clinic appointment scheduling and patient queue desk workflows.',
    role: 'Student Developer',
    features: [],
  },
  {
    slug: 'community-food-connect',
    index: 9,
    title: 'Community Food Connect',
    description: 'Community-based food sharing platform.',
    category: 'Community',
    featured: false,
    tech: [],
    links: { github: '', live: '' },
    coverImage: '/projects/community-food-connect-cover.webp',
    thumbImage: '/projects/community-food-connect-thumb.webp',
    problem:
      'Surplus edible food often goes unused while nearby communities lack a structured coordination channel to share it promptly.',
    solution:
      'Connects food contributors and local communities through a community-based food sharing platform.',
    role: 'Student Developer',
    features: [],
  },
  {
    slug: 'trip-assist-india',
    index: 10,
    title: 'Trip Assist India',
    description: 'Travel assistance project for India.',
    category: 'Community',
    featured: false,
    tech: [],
    links: { github: '', live: '' },
    coverImage: '/projects/trip-assist-india-cover.webp',
    thumbImage: '/projects/trip-assist-india-thumb.webp',
    problem:
      'Navigating varied destinations and regional routes across India is smoother with organized travel assistance in one place.',
    solution:
      'Provides structured travel guidance and assistance tailored for journeys across India.',
    role: 'Student Developer',
    features: [],
  },
];

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'AI',
  'Public Safety',
  'Management',
  'Community',
];

export const CONFIRMED_TECH_FILTERS = Array.from(
  new Set(PROJECTS.flatMap((p) => p.tech)),
);

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  if (!slug) return undefined;
  return PROJECTS.find((p) => p.slug === slug);
}
