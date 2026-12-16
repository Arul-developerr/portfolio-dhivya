export interface CertificationEntry {
  id: string;
  provider: string;
  credentialType: string;
  summary: string;
  fileUrl: string; // Empty unless an authentic certificate PDF/image is supplied
}

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'nptel',
    provider: 'NPTEL',
    credentialType: 'Online certification',
    summary: 'Completed NPTEL online certification coursework strengthening foundational academic and technical study.',
    fileUrl: '',
  },
  {
    id: 'oracle',
    provider: 'Oracle',
    credentialType: 'Course completion',
    summary: 'Completed structured technical coursework through Oracle.',
    fileUrl: '',
  },
  {
    id: 'ibm',
    provider: 'IBM',
    credentialType: 'Certification',
    summary: 'Completed certification program through IBM.',
    fileUrl: '',
  },
  {
    id: 'hackerrank',
    provider: 'HackerRank',
    credentialType: 'Certification',
    summary: 'Earned HackerRank certification demonstrating verified problem-solving and programming fundamentals.',
    fileUrl: '',
  },
];
