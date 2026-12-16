import {
  Brain,
  Code2,
  Database,
  Globe,
  HardDrive,
  Layers,
  Server,
  Sparkles,
  Terminal,
} from 'lucide-react';

export function getSkillIcon(id: string) {
  switch (id) {
    case 'java':
      return Code2;
    case 'sql':
    case 'dbms':
      return Database;
    case 'mongodb':
      return HardDrive;
    case 'rest-apis':
      return Globe;
    case 'backend':
      return Server;
    case 'react':
    case 'nextjs':
      return Layers;
    case 'ai-apps':
      return Sparkles;
    case 'problem-solving':
      return Brain;
    default:
      return Terminal;
  }
}
