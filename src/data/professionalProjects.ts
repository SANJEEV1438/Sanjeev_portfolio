export interface ProfessionalProject {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  status: 'Active Development' | 'Concept & Prototype' | 'Completed';
  thumbnail: string;
  thumbnailAlt: string;
  overview: string;
  problemStatement: string;
  proposedSolution: string;
  features: string[];
  techStack: string[];
  screenshots: { src: string; caption: string }[];
  githubUrl?: string;
  liveDemoUrl?: string;
  year: string;
}

export const PROFESSIONAL_PROJECTS: ProfessionalProject[] = [
  {
    slug: 'aquarisk-ai',
    index: '01',
    title: 'AquaRisk AI',
    subtitle: 'Predictive Water Loss Timeline & Counterfactual Simulation Engine',
    category: 'AI & Industrial IoT',
    status: 'Concept & Prototype',
    thumbnail: '/images/projects/aquarisk-ai.svg',
    thumbnailAlt:
      'AquaRisk AI industrial water pipeline monitoring dashboard showing smart sensor nodes and predictive leak timeline',
    overview:
      'An AI-powered industrial water monitoring and predictive leak detection system that identifies water losses, estimates severity, predicts potential losses, and supports automated emergency responses.',
    problemStatement:
      'Industrial and municipal water distribution networks suffer from undetected micro-leaks and delayed fault diagnostics, leading to significant resource loss and reactive maintenance costs.',
    proposedSolution:
      'AquaRisk AI models pipeline flow and pressure telemetry over time, surfaces early leak probabilities, and runs counterfactual simulations to estimate water saved under targeted interventions.',
    features: [
      'Smart water sensor telemetry ingestion and anomaly scoring',
      'Predictive water loss timeline forecasting',
      'Counterfactual simulation engine for intervention impact analysis',
      'Severity estimation and automated emergency response alerts',
    ],
    techStack: ['Python', 'React', 'TypeScript', 'PostgreSQL', 'AI / ML'],
    screenshots: [
      {
        src: '/images/projects/aquarisk-ai.svg',
        caption: 'AquaRisk AI — Industrial Pipeline Telemetry & Predictive Water Loss Timeline',
      },
    ],
    year: '2025',
  },
  {
    slug: 'volt',
    index: '02',
    title: 'VOLT',
    subtitle: 'Internet Download Manager',
    category: 'Systems & Desktop Software',
    status: 'Concept & Prototype',
    thumbnail: '/images/projects/volt.svg',
    thumbnailAlt:
      'VOLT cross-platform Internet Download Manager dark desktop UI with segmented download progress and speed graph',
    overview:
      'A modern cross-platform download manager focused on efficient download handling, download monitoring, and a clean desktop experience.',
    problemStatement:
      'Traditional download managers often feel dated, lack cross-platform consistency, or clutter the user experience with intrusive interfaces.',
    proposedSolution:
      'VOLT reimagines download management with a minimal editorial interface, multi-connection chunking, pause/resume resilience, and bandwidth monitoring.',
    features: [
      'Multi-threaded segmented file downloading',
      'Smart queue management with priority scheduling',
      'Cross-platform architecture with clean desktop UI',
      'Real-time transfer speed monitoring and checksum verification',
    ],
    techStack: ['Java', 'Python', 'React', 'TypeScript'],
    screenshots: [
      {
        src: '/images/projects/volt.svg',
        caption: 'VOLT — Cross-Platform Download Queue & Speed Telemetry Dashboard',
      },
    ],
    year: '2025',
  },
  {
    slug: 'voxresolve-ai',
    index: '03',
    title: 'VoxResolve AI',
    subtitle: 'Multilingual Complaint Classification Platform',
    category: 'Full Stack & NLP',
    status: 'Active Development',
    thumbnail: '/images/projects/voxresolve-ai.svg',
    thumbnailAlt:
      'VoxResolve AI multilingual customer complaint classification and business analytics SaaS dashboard',
    overview:
      'An AI-powered multilingual complaint management platform designed for local businesses. It helps customers submit complaints, classifies them, and enables businesses to manage and resolve customer issues.',
    problemStatement:
      'Local service providers receive unstructured customer feedback across multiple languages and channels, making manual triage slow and error-prone.',
    proposedSolution:
      'VoxResolve AI normalizes multilingual text inputs, classifies complaint intent and urgency, and presents actionable resolution workflows for business teams.',
    features: [
      'Multilingual complaint intake and language detection',
      'Automated AI category and urgency classification',
      'Structured ticket dashboard for local business teams',
      'PostgreSQL-backed audit trail and resolution analytics',
    ],
    techStack: ['React', 'TypeScript', 'Python', 'PostgreSQL', 'AI / NLP'],
    screenshots: [
      {
        src: '/images/projects/voxresolve-ai.svg',
        caption: 'VoxResolve AI — Multilingual Complaint Triage & Analytics Interface',
      },
    ],
    year: '2025',
  },
  {
    slug: 'smart-classroom-scheduler',
    index: '04',
    title: 'Smart Classroom & Timetable Scheduler',
    subtitle: 'Intelligent Academic Management & Allocation Platform',
    category: 'Full Stack Web Application',
    status: 'Completed',
    thumbnail: '/images/projects/smart-classroom.svg',
    thumbnailAlt:
      'Smart Classroom and Timetable Scheduler UI showing weekly classroom allocation grid and faculty management',
    overview:
      'An intelligent academic management platform for classroom allocation, timetable scheduling, faculty management, attendance tracking, notifications, and report generation.',
    problemStatement:
      'Manual college timetable creation frequently results in room clashes, uneven faculty schedules, and fragmented attendance tracking.',
    proposedSolution:
      'A centralized scheduling engine with constraint-aware slot allocation, role-based views for faculty and administrators, and integrated attendance alerts and reporting.',
    features: [
      'Conflict-free classroom and lab allocation engine',
      'Faculty availability and workload management',
      'Digital attendance tracking and report generation',
      'Automated schedule change notifications',
    ],
    techStack: ['React', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL', 'SQL'],
    screenshots: [
      {
        src: '/images/projects/smart-classroom.svg',
        caption: 'Smart Classroom — Weekly Timetable Matrix & Classroom Allocation Dashboard',
      },
    ],
    year: '2025',
  },
];
