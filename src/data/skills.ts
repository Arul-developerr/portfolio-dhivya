export type SkillCategoryId =
  | 'programming'
  | 'backend'
  | 'databases'
  | 'frontend'
  | 'additional';

export interface SkillNode {
  id: string;
  name: string;
  category: SkillCategoryId;
  categoryLabel: string;
  layerRole: 'interface' | 'api' | 'logic' | 'storage' | 'intelligence';
  summary: string;
  systemConnection: string;
  connectsTo: string[];
  relatedProjectSlugs: string[];
}

export interface SkillGroup {
  id: SkillCategoryId;
  title: string;
  description: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming',
    description: 'Core languages for writing structured application logic and relational queries.',
    items: ['Java', 'SQL'],
  },
  {
    id: 'backend',
    title: 'Backend engineering',
    description: 'Service design, API communication contracts, and database management fundamentals.',
    items: ['Backend fundamentals', 'REST APIs', 'DBMS'],
  },
  {
    id: 'databases',
    title: 'Databases',
    description: 'Relational integrity and document-oriented persistence across application needs.',
    items: ['MongoDB', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend technologies',
    description: 'Component-driven web interfaces that consume backend APIs reliably.',
    items: ['React', 'Next.js'],
  },
  {
    id: 'additional',
    title: 'Additional areas',
    description: 'Applied AI features and consistent algorithmic problem solving.',
    items: ['AI applications', 'Problem solving'],
  },
];

export const SKILL_NODES: SkillNode[] = [
  {
    id: 'java',
    name: 'Java',
    category: 'programming',
    categoryLabel: 'Programming',
    layerRole: 'logic',
    summary: 'Core object-oriented language for backend service logic, data structures, and reliable server code.',
    systemConnection: 'Implements business rules, request handlers, and data processing pipelines.',
    connectsTo: ['rest-apis', 'backend-fundamentals', 'dbms', 'problem-solving'],
    relatedProjectSlugs: ['hr-employee-management-system', 'clinic-appointment-desk'],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'databases',
    categoryLabel: 'Programming & Databases',
    layerRole: 'storage',
    summary: 'Structured query language for schema design, relational joins, indexing, and transactional data queries.',
    systemConnection: 'Persists and queries structured entities consistently under DBMS constraints.',
    connectsTo: ['dbms', 'java', 'rest-apis', 'mongodb'],
    relatedProjectSlugs: ['fakeguard-ai', 'hr-employee-management-system', 'clinic-appointment-desk'],
  },
  {
    id: 'backend-fundamentals',
    name: 'Backend fundamentals',
    category: 'backend',
    categoryLabel: 'Backend engineering',
    layerRole: 'logic',
    summary: 'Server request lifecycle, validation, error handling, separation of concerns, and data flow integrity.',
    systemConnection: 'Connects client actions cleanly to business logic and database layers.',
    connectsTo: ['java', 'rest-apis', 'dbms', 'ai-applications'],
    relatedProjectSlugs: ['janaseva-360', 'smart-flood-risk-watch', 'smart-ambulance-dispatch'],
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    category: 'backend',
    categoryLabel: 'Backend engineering',
    layerRole: 'api',
    summary: 'Resource-oriented HTTP endpoints, status codes, JSON payloads, and predictable client–server contracts.',
    systemConnection: 'Bridges React/Next.js frontends with backend Java logic and persistent stores.',
    connectsTo: ['react', 'nextjs', 'java', 'backend-fundamentals', 'sql', 'mongodb'],
    relatedProjectSlugs: ['fakeguard-ai', 'janaseva-360', 'campuspulse'],
  },
  {
    id: 'dbms',
    name: 'DBMS',
    category: 'backend',
    categoryLabel: 'Backend engineering',
    layerRole: 'storage',
    summary: 'Database management concepts: normalization, keys, integrity constraints, and transaction reliability.',
    systemConnection: 'Shapes how SQL and document stores keep application data coherent.',
    connectsTo: ['sql', 'mongodb', 'java', 'backend-fundamentals'],
    relatedProjectSlugs: ['hr-employee-management-system', 'campuspulse', 'clinic-appointment-desk'],
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    category: 'databases',
    categoryLabel: 'Databases',
    layerRole: 'storage',
    summary: 'Document-based NoSQL persistence suited for flexible schemas and semi-structured application data.',
    systemConnection: 'Complements relational SQL tables in full-stack applications like FakeGuard AI.',
    connectsTo: ['rest-apis', 'nextjs', 'sql', 'dbms'],
    relatedProjectSlugs: ['fakeguard-ai', 'community-food-connect'],
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    categoryLabel: 'Frontend technologies',
    layerRole: 'interface',
    summary: 'Declarative component library for building responsive UIs that consume backend API responses.',
    systemConnection: 'Captures user intent and renders verified backend state clearly.',
    connectsTo: ['nextjs', 'rest-apis', 'ai-applications'],
    relatedProjectSlugs: ['fakeguard-ai', 'janaseva-360'],
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    category: 'frontend',
    categoryLabel: 'Frontend technologies',
    layerRole: 'interface',
    summary: 'Full-stack React framework supporting routing, server rendering, and structured API integration.',
    systemConnection: 'Connects UI views cleanly to backend endpoints and databases.',
    connectsTo: ['react', 'rest-apis', 'mongodb', 'sql'],
    relatedProjectSlugs: ['fakeguard-ai'],
  },
  {
    id: 'ai-applications',
    name: 'AI applications',
    category: 'additional',
    categoryLabel: 'Additional areas',
    layerRole: 'intelligence',
    summary: 'Integrating practical AI analysis, scheme assistance, and transparent risk scoring into software.',
    systemConnection: 'Runs inside backend workflows to power intelligent guidance and risk explanation.',
    connectsTo: ['backend-fundamentals', 'rest-apis', 'react'],
    relatedProjectSlugs: ['janaseva-360', 'fakeguard-ai'],
  },
  {
    id: 'problem-solving',
    name: 'Problem solving',
    category: 'additional',
    categoryLabel: 'Additional areas',
    layerRole: 'logic',
    summary: 'Algorithmic reasoning and edge-case discipline practiced across 200 completed LeetCode problems.',
    systemConnection: 'Strengthens time/space awareness and clarity in backend algorithms and queries.',
    connectsTo: ['java', 'backend-fundamentals', 'sql'],
    relatedProjectSlugs: ['smart-ambulance-dispatch', 'smart-flood-risk-watch'],
  },
];

export const FLAT_SKILL_LABELS = [
  'Java',
  'SQL',
  'REST APIs',
  'MongoDB',
  'React',
  'Next.js',
  'Backend fundamentals',
  'DBMS',
  'AI applications',
  'Problem solving',
];
