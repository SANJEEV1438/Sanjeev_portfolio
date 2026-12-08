export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    title: 'Programming Languages',
    description: 'Core languages used across systems, web, and algorithmic problem solving.',
    items: ['Java', 'Python', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Libraries',
    description: 'Modern frontend and backend ecosystems for building scalable applications.',
    items: ['React', 'TypeScript', 'Spring Boot', 'Tailwind CSS'],
  },
  {
    id: 'databases',
    title: 'Databases & Querying',
    description: 'Relational data modeling, schema design, and query optimization.',
    items: ['PostgreSQL', 'SQL'],
  },
  {
    id: 'domains',
    title: 'Focus Areas & Tooling',
    description: 'Emerging domains and collaborative engineering workflows.',
    items: ['Cybersecurity', 'Artificial Intelligence', 'UI/UX Design', 'Git', 'GitHub', 'Prompt Engineering'],
  },
];
