import { PROFILE } from './profile';
import { PROJECTS } from './projects';
import { SKILL_GROUPS } from './skills';
import { CERTIFICATIONS } from './achievements';
import { JOURNEY_CHAPTERS } from './journey';

export interface AssistantAnswer {
  answer: string;
  links?: Array<{ label: string; to: string }>;
}

export const QUICK_PROMPTS = [
  'What backend skills does Dhivyadharshini know?',
  'Tell me about JanaSeva 360 and FakeGuard AI',
  'What are her academic stats and LeetCode count?',
  'Which certifications has she completed?',
  'How can I contact her or view her résumé?',
];

export function queryPortfolioAssistant(rawQuery: string): AssistantAnswer {
  const q = rawQuery.trim().toLowerCase();

  if (!q) {
    return {
      answer:
        'Ask a question about Dhivyadharshini’s verified education, backend skills, 10 projects, LeetCode practice, certifications, or résumé.',
    };
  }

  // Specific project lookup
  const matchedProject = PROJECTS.find(
    (p) =>
      q.includes(p.name.toLowerCase()) ||
      q.includes(p.slug.replace(/-/g, ' ')) ||
      (p.slug === 'fakeguard-ai' && q.includes('fake job')) ||
      (p.slug === 'janaseva-360' && q.includes('janaseva')) ||
      (p.slug === 'smart-flood-risk-watch' && q.includes('flood')),
  );

  if (matchedProject) {
    const featureNote = matchedProject.verifiedFeatures.length
      ? ` Confirmed features: ${matchedProject.verifiedFeatures.join(', ')}.`
      : '';
    const techNote = matchedProject.confirmedTechStack.length
      ? ` Confirmed stack: ${matchedProject.confirmedTechStack.join(', ')}.`
      : '';
    const refNote = matchedProject.referenceId
      ? ` Reference ID: ${matchedProject.referenceId}.`
      : '';
    return {
      answer: `${matchedProject.name} (${matchedProject.category}) — ${matchedProject.shortDescription}${featureNote}${techNote}${refNote}`,
      links: [
        { label: `Open ${matchedProject.name} Case Study`, to: `/projects/${matchedProject.slug}` },
        { label: 'View All 10 Projects', to: '/projects' },
      ],
    };
  }

  if (
    q.includes('skill') ||
    q.includes('stack') ||
    q.includes('java') ||
    q.includes('sql') ||
    q.includes('backend') ||
    q.includes('database') ||
    q.includes('react') ||
    q.includes('mongo')
  ) {
    const grouped = SKILL_GROUPS.map((g) => `${g.title}: ${g.items.join(', ')}`).join(' · ');
    return {
      answer: `Dhivyadharshini focuses on backend engineering and full-stack fundamentals. Verified skill areas — ${grouped}.`,
      links: [{ label: 'Explore Interactive Skills Map', to: '/skills' }],
    };
  }

  if (
    q.includes('cgpa') ||
    q.includes('college') ||
    q.includes('education') ||
    q.includes('degree') ||
    q.includes('graduat') ||
    q.includes('leetcode') ||
    q.includes('stat') ||
    q.includes('academic')
  ) {
    return {
      answer: `She is pursuing ${PROFILE.education.degree} at ${PROFILE.education.institution} (expected graduation ${PROFILE.education.expectedGraduation}) with a current CGPA of ${PROFILE.education.cgpa}, has solved 200 LeetCode problems, built 10 projects, and holds credentials from 4 certification providers.`,
      links: [
        { label: 'About & Education', to: '/about' },
        { label: 'Achievements', to: '/achievements' },
      ],
    };
  }

  if (
    q.includes('certif') ||
    q.includes('nptel') ||
    q.includes('oracle') ||
    q.includes('ibm') ||
    q.includes('hackerrank')
  ) {
    const list = CERTIFICATIONS.map((c) => `${c.provider} (${c.credentialType})`).join(', ');
    return {
      answer: `Verified certification providers: ${list}.`,
      links: [{ label: 'View Achievements & Certifications', to: '/achievements' }],
    };
  }

  if (
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('github') ||
    q.includes('linkedin') ||
    q.includes('hire') ||
    q.includes('intern') ||
    q.includes('location')
  ) {
    const configuredLinks = PROFILE.socialLinks.filter((l) => Boolean(l.url));
    const linkStatus = configuredLinks.length
      ? `Configured links: ${configuredLinks.map((l) => l.label).join(', ')}.`
      : 'GitHub, LinkedIn, and Email destinations are configurable in the portfolio data and are currently awaiting publication.';
    return {
      answer: `Dhivyadharshini is based in ${PROFILE.location} and is seeking internship opportunities and backend engineering collaborations. ${linkStatus}`,
      links: [
        { label: 'Go to Contact Page', to: '/contact' },
        { label: 'View Résumé', to: '/resume' },
      ],
    };
  }

  if (q.includes('resume') || q.includes('résumé') || q.includes('cv') || q.includes('pdf')) {
    return {
      answer:
        'A print-ready, recruiter-friendly HTML résumé with Print / Save-to-PDF and one-click plain-text copy is available on the Résumé page.',
      links: [{ label: 'Open Résumé Page', to: '/resume' }],
    };
  }

  if (q.includes('journey') || q.includes('timeline') || q.includes('learn')) {
    return {
      answer: `Her learning journey spans ${JOURNEY_CHAPTERS.length} chapters—from starting B.Tech IT at Excel Engineering College, building Java/SQL/MongoDB & REST API foundations, solving 200 LeetCode problems, completing 4 provider certifications, and shipping 10 projects toward her 2028 graduation goal.`,
      links: [{ label: 'Explore Learning Journey', to: '/journey' }],
    };
  }

  if (q.includes('project') || q.includes('work') || q.includes('all')) {
    return {
      answer: `She has 10 verified projects across AI, Public Safety, Management, and Community: ${PROJECTS.map((p) => p.name).join(', ')}.`,
      links: [
        { label: 'Browse All 10 Projects', to: '/projects' },
        { label: 'Open Interactive Showcase', to: '/showcase' },
      ],
    };
  }

  return {
    answer: `${PROFILE.fullName} is an ${PROFILE.professionalTitle} from ${PROFILE.location}, currently studying ${PROFILE.education.degree} at ${PROFILE.education.institution} (CGPA ${PROFILE.education.cgpa}, graduating ${PROFILE.education.expectedGraduation}). Try asking about her 10 projects, backend skills, 200 LeetCode milestone, certifications, or résumé.`,
    links: [
      { label: 'About', to: '/about' },
      { label: 'Projects', to: '/projects' },
      { label: 'Skills', to: '/skills' },
    ],
  };
}
