export type ProjectCategory = 'AI' | 'Public Safety' | 'Management' | 'Community';

export interface ProposedLayer {
  layer: string;
  responsibility: string;
}

export interface ProjectItem {
  slug: string;
  index: number;
  name: string;
  category: ProjectCategory;
  shortDescription: string;
  featured: boolean;
  hasDetailedDocumentation: boolean;
  problem: string;
  objective: string;
  verifiedFeatures: string[];
  confirmedTechStack: string[];
  referenceId?: string;
  liveDemoUrl?: string;
  repoUrl?: string;
  screenshotUrl?: string;
  userJourney?: string[];
  proposedArchitecture: ProposedLayer[];
  coverMotif:
    | 'civic-routing'
    | 'risk-scoring'
    | 'flood-telemetry'
    | 'org-schema'
    | 'campus-grid'
    | 'dispatch-route'
    | 'infra-nodes'
    | 'clinic-schedule'
    | 'food-network'
    | 'india-corridors';
}

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'AI',
  'Public Safety',
  'Management',
  'Community',
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'janaseva-360',
    index: 1,
    name: 'JanaSeva 360',
    category: 'AI',
    shortDescription: 'AI-powered citizen–government assistance platform.',
    featured: true,
    hasDetailedDocumentation: true,
    problem:
      'Navigating public schemes, grievance escalation paths, and government deadlines often creates friction for citizens seeking timely public services.',
    objective:
      'Unify scheme discovery, AI-assisted citizen guidance, automatic complaint escalation, and community verification into a transparent civic assistance platform.',
    verifiedFeatures: [
      'AI citizen assistant',
      'Government scheme finder',
      'Automatic complaint escalation',
      'Community issue verification',
      'Citizen satisfaction and feedback',
      'Government deadline alerts',
    ],
    confirmedTechStack: [],
    userJourney: [
      'Citizen queries the AI citizen assistant or searches eligible government schemes.',
      'Complaint or local issue is submitted with deadline tracking and community verification.',
      'Unresolved issues trigger automatic complaint escalation across service tiers.',
      'Citizen satisfaction and feedback loops close the service record with deadline alerts.',
    ],
    proposedArchitecture: [
      {
        layer: 'Client Interface',
        responsibility: 'Accessible civic portal for scheme queries, grievance submission, and status tracking.',
      },
      {
        layer: 'API & Routing Layer',
        responsibility: 'REST endpoints handling citizen queries, deadline alert schedules, and escalation triggers.',
      },
      {
        layer: 'AI Assistance Module',
        responsibility: 'Natural-language scheme matching and civic request classification.',
      },
      {
        layer: 'Civic Data Store',
        responsibility: 'Structured persistence for complaints, verification records, scheme rules, and feedback.',
      },
    ],
    coverMotif: 'civic-routing',
  },
  {
    slug: 'fakeguard-ai',
    index: 2,
    name: 'FakeGuard AI',
    category: 'AI',
    shortDescription: 'AI-based fake job detection system.',
    featured: true,
    hasDetailedDocumentation: true,
    problem:
      'Job seekers—especially students and early-career applicants—frequently encounter deceptive job listings that mimic legitimate hiring posts.',
    objective:
      'Analyze job descriptions automatically, detect fraudulent posting indicators, score risk clearly from 0 to 100, and explain the rationale behind each assessment.',
    verifiedFeatures: [
      'Job description analysis',
      'Fake job detection',
      'Risk score ranging from 0 to 100',
      'Risk explanation',
    ],
    confirmedTechStack: ['React', 'Next.js', 'MongoDB', 'SQL'],
    referenceId: 'ai-fake-job-detector-project-x1c2',
    userJourney: [
      'Applicant enters or pastes a job description for evaluation.',
      'Backend analysis pipeline evaluates suspicious patterns and listing metadata.',
      'System computes a normalized risk score from 0 to 100.',
      'Clear risk explanation breaks down specific warning factors for the user.',
    ],
    proposedArchitecture: [
      {
        layer: 'Frontend (React / Next.js)',
        responsibility: 'Interactive job description submission and 0–100 risk breakdown presentation.',
      },
      {
        layer: 'Detection & Scoring Engine',
        responsibility: 'Evaluates job description signals to compute risk score and explanatory reasons.',
      },
      {
        layer: 'Hybrid Persistence (MongoDB & SQL)',
        responsibility: 'Document storage for unstructured job text alongside relational audit and scoring records.',
      },
    ],
    coverMotif: 'risk-scoring',
  },
  {
    slug: 'smart-flood-risk-watch',
    index: 3,
    name: 'Smart Flood Risk Watch',
    category: 'Public Safety',
    shortDescription: 'Flood monitoring and risk alert system.',
    featured: true,
    hasDetailedDocumentation: true,
    problem:
      'Regions vulnerable to sudden water-level spikes need clear risk visibility and timely alerts so communities can respond early.',
    objective:
      'Provide focused flood risk monitoring, clear spatial/status risk visualization, and prompt alert notifications.',
    verifiedFeatures: [
      'Flood risk monitoring',
      'Risk visualization',
      'Alert notifications',
    ],
    confirmedTechStack: [],
    userJourney: [
      'Monitoring view tracks incoming flood risk indicators across zones.',
      'Risk visualization translates changing status into clear severity levels.',
      'Threshold crossings trigger timely alert notifications.',
    ],
    proposedArchitecture: [
      {
        layer: 'Ingestion & Telemetry API',
        responsibility: 'Receives periodic water-level and risk signals for regional monitoring.',
      },
      {
        layer: 'Threshold Alert Service',
        responsibility: 'Evaluates risk thresholds and dispatches alert notifications.',
      },
      {
        layer: 'Visualization Dashboard',
        responsibility: 'Displays current risk tiers and monitoring status clearly.',
      },
    ],
    coverMotif: 'flood-telemetry',
  },
  {
    slug: 'hr-employee-management-system',
    index: 4,
    name: 'HR Employee Management System',
    category: 'Management',
    shortDescription: 'Employee data and workforce management system.',
    featured: false,
    hasDetailedDocumentation: false,
    problem:
      'Growing teams require a structured, reliable system to store employee records and manage core workforce administration without manual inconsistency.',
    objective:
      'Centralize employee data and workforce management operations within an organized management platform.',
    verifiedFeatures: [],
    confirmedTechStack: [],
    proposedArchitecture: [
      {
        layer: 'Relational Data Model',
        responsibility: 'Normalized employee profiles, role records, and department mappings.',
      },
      {
        layer: 'Workforce API Layer',
        responsibility: 'Structured CRUD operations with validation and access-scoped queries.',
      },
    ],
    coverMotif: 'org-schema',
  },
  {
    slug: 'campuspulse',
    index: 5,
    name: 'CampusPulse',
    category: 'Management',
    shortDescription: 'Smart campus management platform.',
    featured: false,
    hasDetailedDocumentation: false,
    problem:
      'Educational campuses juggle academic notices, coordination tasks, and institutional workflows across disconnected channels.',
    objective:
      'Bring smart campus management workflows together inside a unified digital platform.',
    verifiedFeatures: [],
    confirmedTechStack: [],
    proposedArchitecture: [
      {
        layer: 'Campus Core Services',
        responsibility: 'Structured endpoints coordinating institutional modules and campus announcements.',
      },
      {
        layer: 'Persistence Tier',
        responsibility: 'Reliable relational storage for campus records and administrative states.',
      },
    ],
    coverMotif: 'campus-grid',
  },
  {
    slug: 'smart-ambulance-dispatch',
    index: 6,
    name: 'Smart Ambulance Dispatch',
    category: 'Public Safety',
    shortDescription: 'Intelligent emergency ambulance coordination system.',
    featured: false,
    hasDetailedDocumentation: false,
    problem:
      'Time-critical medical emergencies suffer when emergency vehicle dispatch lacks rapid, coordinated status tracking.',
    objective:
      'Coordinate emergency ambulance assignment and response workflows more intelligently.',
    verifiedFeatures: [],
    confirmedTechStack: [],
    proposedArchitecture: [
      {
        layer: 'Dispatch Coordination Engine',
        responsibility: 'Matches incoming emergency incidents with available ambulance units.',
      },
      {
        layer: 'Incident State Store',
        responsibility: 'Tracks active emergency status transitions reliably.',
      },
    ],
    coverMotif: 'dispatch-route',
  },
  {
    slug: 'public-infrastructure-monitor',
    index: 7,
    name: 'Public Infrastructure Monitor',
    category: 'Public Safety',
    shortDescription: 'Public infrastructure issue monitoring system.',
    featured: false,
    hasDetailedDocumentation: false,
    problem:
      'Public utilities, roads, and civic assets deteriorate faster when maintenance issues lack organized reporting and status tracking.',
    objective:
      'Monitor reported public infrastructure issues systematically so status visibility remains clear.',
    verifiedFeatures: [],
    confirmedTechStack: [],
    proposedArchitecture: [
      {
        layer: 'Issue Tracking Service',
        responsibility: 'Logs civic infrastructure reports with category and resolution states.',
      },
      {
        layer: 'Monitoring View',
        responsibility: 'Aggregates open and resolved civic maintenance items.',
      },
    ],
    coverMotif: 'infra-nodes',
  },
  {
    slug: 'clinic-appointment-desk',
    index: 8,
    name: 'Clinic Appointment Desk',
    category: 'Management',
    shortDescription: 'Online clinic appointment management system.',
    featured: false,
    hasDetailedDocumentation: false,
    problem:
      'Walk-in and phone-only clinic booking frequently leads to scheduling overlaps and unpredictable patient wait times.',
    objective:
      'Streamline online clinic appointment scheduling and desk coordination for clinics and patients.',
    verifiedFeatures: [],
    confirmedTechStack: [],
    proposedArchitecture: [
      {
        layer: 'Scheduling Logic',
        responsibility: 'Manages appointment slot availability and conflict-free reservations.',
      },
      {
        layer: 'Patient & Visit Store',
        responsibility: 'Maintains organized booking records and appointment status.',
      },
    ],
    coverMotif: 'clinic-schedule',
  },
  {
    slug: 'community-food-connect',
    index: 9,
    name: 'Community Food Connect',
    category: 'Community',
    shortDescription: 'Community-based food sharing platform.',
    featured: false,
    hasDetailedDocumentation: false,
    problem:
      'Edible surplus food often goes unused because donors lack an accessible channel to reach nearby community recipients promptly.',
    objective:
      'Facilitate community-based food sharing through an organized coordination platform.',
    verifiedFeatures: [],
    confirmedTechStack: [],
    proposedArchitecture: [
      {
        layer: 'Matching & Listing API',
        responsibility: 'Coordinates available food listings with nearby community requests.',
      },
      {
        layer: 'Community Persistence',
        responsibility: 'Tracks active availability and completed handoffs cleanly.',
      },
    ],
    coverMotif: 'food-network',
  },
  {
    slug: 'trip-assist-india',
    index: 10,
    name: 'Trip Assist India',
    category: 'Community',
    shortDescription: 'Travel assistance project for India.',
    featured: false,
    hasDetailedDocumentation: false,
    problem:
      'Planning and navigating regional journeys across India involves scattered travel details that benefit from unified assistance.',
    objective:
      'Offer practical travel assistance tailored to travelers exploring destinations across India.',
    verifiedFeatures: [],
    confirmedTechStack: [],
    proposedArchitecture: [
      {
        layer: 'Travel Data Services',
        responsibility: 'Serves destination and itinerary assistance endpoints cleanly.',
      },
      {
        layer: 'Structured Guide Repository',
        responsibility: 'Stores regional travel information and route summaries.',
      },
    ],
    coverMotif: 'india-corridors',
  },
];

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  if (!slug) return undefined;
  return PROJECTS.find((p) => p.slug === slug);
}

export function getRelatedProjects(current: ProjectItem, count = 3): ProjectItem[] {
  const sameCategory = PROJECTS.filter(
    (p) => p.slug !== current.slug && p.category === current.category,
  );
  const others = PROJECTS.filter(
    (p) => p.slug !== current.slug && p.category !== current.category,
  );
  return [...sameCategory, ...others].slice(0, count);
}
