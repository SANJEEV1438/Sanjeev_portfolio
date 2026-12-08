export interface TimelineEntry {
  id: string;
  period: string;
  role: string;
  organization: string;
  type: 'Education' | 'Experience' | 'Leadership' | 'Hackathon' | 'Certification';
  description: string;
}

export const EDUCATION_INFO = {
  degree: 'B.E. Computer Science and Engineering',
  institution: 'V.S.B. Engineering College',
  period: '2024 – 2028',
  focus: 'Software Development, Cybersecurity, Artificial Intelligence & Practical Digital Systems',
};

export const EXPERIENCE_TIMELINE: TimelineEntry[] = [
  {
    id: 'vsb-cse',
    period: '2024 – 2028',
    role: 'B.E. Computer Science and Engineering',
    organization: 'V.S.B. Engineering College',
    type: 'Education',
    description:
      'Pursuing undergraduate studies in Computer Science and Engineering with a focus on full-stack systems, cybersecurity fundamentals, and applied AI.',
  },
  {
    id: 'digital-team-manager',
    period: 'Leadership',
    role: 'Digital Team Manager',
    organization: 'V.S.B. Engineering College',
    type: 'Leadership',
    description:
      'Leading digital media coordination, event coverage workflows, cross-team collaboration, and visual communication initiatives across campus events.',
  },
  {
    id: 'smart-classroom-exp',
    period: 'Project & Internship',
    role: 'Smart Classroom & Timetable Scheduler Developer',
    organization: 'Academic Operations Initiative',
    type: 'Experience',
    description:
      'Designed and built an integrated academic scheduling, classroom allocation, faculty management, attendance, and notification system.',
  },
  {
    id: 'kpr-jarvis',
    period: 'Hackathon Finalist',
    role: 'Jarvis 24-Hour Hackathon — Finalist',
    organization: 'KPR Institute of Engineering and Technology',
    type: 'Hackathon',
    description:
      'Competed in an intensive 24-hour engineering sprint, rapid-prototyping and pitching a working technical solution to the judging panel.',
  },
  {
    id: 'rathinam-fest',
    period: 'Finalist',
    role: 'Rathinam Techno-Cultural Fest — Finalist',
    organization: 'Rathinam Group of Institutions',
    type: 'Hackathon',
    description:
      'Reached the finalist stage in technical problem solving and project presentation at the inter-collegiate techno-cultural fest.',
  },
];

export const CERTIFICATIONS: TimelineEntry[] = [
  {
    id: 'tata-forage',
    period: 'Job Simulation',
    role: 'Tata Cybersecurity Analyst Job Simulation',
    organization: 'Forage',
    type: 'Certification',
    description:
      'Completed practical cybersecurity analyst tasks covering identity and access management fundamentals, security assessments, and strategy alignment.',
  },
  {
    id: 'simplilearn-gemini',
    period: 'Course',
    role: 'Google Gemini Course',
    organization: 'Simplilearn',
    type: 'Certification',
    description:
      'Explored generative AI workflows, multimodal prompting, and practical applications using Google Gemini.',
  },
  {
    id: 'unstop-genai',
    period: 'Participation',
    role: 'Generative AI Certificate of Participation',
    organization: 'Unstop',
    type: 'Certification',
    description:
      'Participated in structured generative AI challenges and applied prompt engineering exercises.',
  },
];
