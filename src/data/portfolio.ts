/**
 * Central portfolio data — verified directly from Aswinsudhan K's official resume
 * and existing project READMEs / repositories.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

export const profile = {
  fullName: 'Aswinsudhan K',
  displayName: 'Aswinsudhan K',
  firstName: 'ASWINSUDHAN K',
  seriesTag: 'THE SERIES',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A SUDHAN ORIGINAL',
  role: 'B.Tech CSBS • Software & AI Developer',
  tagline: ['B.Tech CSBS', 'Software Development', 'Artificial Intelligence'],
  intro:
    'Motivated Computer Science and Business Systems undergraduate with interests in software development, artificial intelligence and innovation. Seeking internship opportunities to apply technical knowledge, strengthen problem-solving skills and contribute to impactful technology solutions.',
  degree: 'B.Tech – Computer Science and Business Systems',
  institution: 'PSNA College of Engineering and Technology',
  location: 'Dindigul, Tamil Nadu, India',
  email: 'aswinharisudhan@gmail.com',
  links: {
    linkedin: 'https://www.linkedin.com/in/aswinsudhank/',
    github: 'https://github.com/Aswinsudhan',
  },
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Aswinsudhan K',
  },
  interests: [
    'Software Development',
    'Artificial Intelligence',
    'Automation',
    'Open Source',
    'Data Science',
    'Space Technology',
  ],
  languages: ['English', 'Tamil'],
};

export type EducationEntry = {
  school: string;
  place: string;
  degree: string;
  status?: string;
};

export const education: EducationEntry[] = [
  {
    school: 'PSNA College of Engineering and Technology',
    place: 'Dindigul',
    degree: 'B.Tech (Pursuing) — Computer Science and Business Systems (CSBS)',
    status: 'Pursuing',
  },
  {
    school: 'Achyutha Public School',
    place: 'CBSE',
    degree: 'Senior Secondary Education (CBSE)',
  },
  {
    school: 'Shri Maharishi Vidya Mandir',
    place: 'Seelapadi, Dindigul',
    degree: 'Secondary Education (CBSE)',
  },
];

export type LeadershipEntry = {
  organization: string;
  role: string;
  place: string;
  points: string[];
};

export const leadershipRoles: LeadershipEntry[] = [
  {
    organization: 'Tamil Nadu Java User Group (TNJUG)',
    role: 'Chapter Leader – PSNACET',
    place: 'PSNACET',
    points: [
      'Leading student community engagement around Java engineering, collaborative sessions, and peer technical learning.',
    ],
  },
  {
    organization: 'TEDxPSNACET',
    role: 'Member - Productions Team Member',
    place: 'PSNACET',
    points: [
      'Supporting production planning, stage coordination, and behind-the-scenes execution for TEDxPSNACET.',
    ],
  },
  {
    organization: 'UiZera RPA Club',
    role: 'Graphic Designing Team',
    place: 'PSNACET',
    points: [
      'Creating visual identities, event graphics, and digital creatives communicating student automation and RPA initiatives.',
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  badge: string;
  genre: string;
  logline: string;
  stack: string[];
  stackNote?: string;
  build: string[];
  features: string[];
  github: string;
  palette: Palette;
  motif: 'orbital' | 'chat' | 'access' | 'energy' | 'drain';
};

export const projects: Project[] = [
  {
    id: 'orbital-intelligence-platform',
    title: 'Orbital Intelligence Platform',
    badge: 'ORIGINAL',
    genre: 'Space Tech • AI • 3D Visualization',
    logline:
      'AI-powered platform for monitoring orbital congestion and space debris, with interactive satellite data dashboards.',
    stack: [
      'React.js',
      'TypeScript',
      'Node.js',
      'React 19',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Express',
      'PostgreSQL',
      'Drizzle ORM',
      'Zod',
    ],
    build: [
      'Developed an AI-powered platform for monitoring orbital congestion and space debris.',
      'Visualized satellite data using interactive dashboards, risk scoring views, and 3D orbital visualization.',
    ],
    features: [
      'Live satellite tracking and orbital debris monitoring across orbital bands',
      'Multi-factor orbital risk analysis and collision close-approach assessment',
      'Interactive 3D orbital globe visualization and altitude analytics charts',
      'Full-stack TypeScript architecture backed by Express, PostgreSQL, Drizzle ORM, and Zod',
    ],
    github: 'https://github.com/Aswinsudhan/Orbital-Intelligence-Platform',
    palette: { from: '#2a0610', via: '#7a0f24', to: '#0b0710', accent: '#ff3d5a' },
    motif: 'orbital',
  },
  {
    id: 'global-chat-web',
    title: 'Global Chat Web',
    badge: 'ORIGINAL',
    genre: 'Real-Time • WebSocket • AI',
    logline: 'Responsive real-time messaging web application with an intuitive interface.',
    stack: ['HTML', 'CSS', 'JavaScript', 'React.js', 'TypeScript', 'Node.js', 'Express', 'WebSocket', 'PostgreSQL', 'Drizzle ORM'],
    build: [
      'Developed a responsive real-time messaging web application.',
      'Enabled seamless communication through an intuitive user interface with global chat and private room support.',
    ],
    features: [
      'Real-time messaging powered by WebSocket events and REST endpoints',
      'Invite-only private rooms with automatic inactivity and retention management',
      'Live online presence indicators, themes, and streaming AI assistant commands',
    ],
    github: 'https://github.com/Aswinsudhan/Global-Chat-Web',
    palette: { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' },
    motif: 'chat',
  },
  {
    id: 'accessindia-ai',
    title: 'AccessIndia AI',
    badge: 'ORIGINAL',
    genre: 'Accessibility • AI • Computer Vision',
    logline:
      'Universal accessibility and smart facility discovery platform helping people with disabilities and senior citizens find accessible places, entrances, and step-free routes across India.',
    stack: [
      'HTML',
      'CSS',
      'JavaScript',
      'Node.js',
      'Express',
      'PostgreSQL',
      'SQLite',
      'Leaflet',
      'OpenStreetMap',
      'Roboflow',
      'Computer Vision',
      'Web Speech API',
      'Docker',
    ],
    build: [
      'Universal Accessibility: Helps people with disabilities and senior citizens discover accessible places, facilities, entrances, and step-free routes across India.',
      'Smart AI Features: Provides smart entrance recommendations, CCTV-based parking detection, accessibility scoring, support for 23 Indian languages, and an AI chatbot.',
      'Facility Management: Offers interactive maps, accessibility status tracking, and separate dashboards for business owners and administrators.',
    ],
    features: [
      'Accessible place discovery and granular accessibility feature scoring',
      'Interactive Leaflet & OpenStreetMap views with step-free route guidance',
      'Smart entrance recommendations, CCTV-based parking detection, 23 Indian languages, and AI chatbot',
      'Role-based dashboards for business owners and administrators',
    ],
    github: 'https://github.com/Aswinsudhan/AccessIndia-AI-Universal-Accessibility-Platform',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'access',
  },
  {
    id: 'personal-energy-waste-simulator',
    title: 'Personal Energy Waste Simulator',
    badge: 'ORIGINAL',
    genre: 'Sustainability • Simulation • Java',
    logline:
      'Web-based application for calculating appliance-wise electricity consumption, estimating electricity costs and identifying avoidable energy usage.',
    stack: ['Java', 'HTML', 'CSS', 'JavaScript', 'Node.js'],
    stackNote:
      'Repository implementation verified: Java 21 console modules paired with a Node.js HTTP server and HTML/CSS/JavaScript web interface.',
    build: [
      'Developed a web-based application to calculate appliance-wise electricity consumption, estimate electricity costs, and identify potentially avoidable energy usage.',
      'Implemented a What-If Simulation feature to compare different appliance usage scenarios and estimate potential energy and cost savings.',
    ],
    features: [
      'Daily, monthly, and yearly appliance-wise electricity consumption calculations',
      'Configurable tariff-based electricity cost estimation',
      'Interactive What-If simulation comparing baseline vs. reduced usage scenarios',
      'Avoidable energy-saving recommendations and browser-local storage persistence',
    ],
    github: 'https://github.com/Aswinsudhan/Personal-Energy-Waste-Simulator',
    palette: { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' },
    motif: 'energy',
  },
  {
    id: 'nirvaan-drainage-intelligence',
    title: 'NIRVAAN – Drainage Intelligence',
    badge: 'ORIGINAL',
    genre: 'Civic Tech • Spatial Analytics • IoT',
    logline:
      'Smart platform for reporting blocked drains, uploading photographs, sharing locations and tracking complaints with simulated sensor-based blockage detection.',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Leaflet',
      'OpenStreetMap',
      'Recharts',
      'IndexedDB',
      'Lucide React',
      'Vitest',
    ],
    build: [
      'A smart platform that allows citizens to report blocked drains by uploading photos, sharing locations, and tracking complaints.',
      'Provides simulated sensor-based blockage detection, priority assessment, hotspot identification, and maintenance tracking.',
    ],
    features: [
      'Citizen complaint reporting with photo upload and geolocation sharing',
      'Simulated sensor-based blockage detection and priority assessment',
      'Hotspot identification on Leaflet maps, Recharts analytics, and maintenance tracking',
      'Client persistence with IndexedDB and automated test suite via Vitest',
    ],
    github: 'https://github.com/Aswinsudhan/NIRVAAN-Drainage-Intelligence',
    palette: { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' },
    motif: 'drain',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
};

export const achievements: Achievement[] = [
  {
    id: 'tnjug',
    title: 'TNJUG Chapter Leader',
    org: 'PSNACET • Tamil Nadu Java User Group',
    detail:
      'Serving as Chapter Leader – PSNACET, fostering student developer learning around Java and modern software engineering.',
    laurel: 'Chapter Leader',
  },
  {
    id: 'tedx',
    title: 'TEDxPSNACET Member',
    org: 'Productions Team Member',
    detail:
      'Contributing as a Productions Team Member to production coordination and event execution for TEDxPSNACET.',
    laurel: 'Productions Team',
  },
  {
    id: 'uizera',
    title: 'UiZera RPA Club',
    org: 'Graphic Designing Team',
    detail:
      'Part of the Graphic Designing Team crafting visual creatives and digital communication for automation activities.',
    laurel: 'Graphic Designing',
  },
];

export type Certification = { issuer: string; name: string };

export const certifications: Certification[] = [
  { issuer: 'Diploma', name: 'Advanced Diploma in Computer Programming (A+)' },
  { issuer: 'Technical Board', name: 'Junior Grade Typewriting English – First Class with Distinction' },
  { issuer: 'HP LIFE', name: 'HP LIFE: AI for Business Professionals' },
  { issuer: 'HP LIFE', name: 'HP LIFE: Critical Thinking in the AI Era' },
  { issuer: 'HP LIFE', name: 'HP LIFE: Professional Networking for Career Growth' },
  { issuer: 'IEI India', name: 'Institution of Engineers (India) Student Membership' },
  { issuer: 'Unstop', name: 'Unstop: Node JS – Certification of Completion' },
  { issuer: 'CII', name: 'CII: Foundational Course on Applied Machine Learning and AI' },
  { issuer: 'MongoDB', name: 'MongoDB Basics for Students' },
  { issuer: 'MongoDB', name: 'AI and Innovation: How MongoDB Enables a Resilient AI Strategy' },
  { issuer: 'MongoDB', name: 'MongoDB Advanced Schema Design Patterns and Anti-Patterns' },
  { issuer: 'Training', name: 'Certificate for the Completion of Introduction to Computers Training' },
  { issuer: 'Google', name: 'Google: Enterprise Agents and Use Cases' },
  { issuer: 'Google', name: 'Google: Agent Fundamentals' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages on resume',
    skills: [
      { name: 'C', mono: 'C' },
      { name: 'C++', mono: 'C+' },
      { name: 'Java', mono: 'Jv', note: 'Core' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interfaces & reactive web apps',
    skills: [
      { name: 'HTML', mono: 'Ht' },
      { name: 'CSS', mono: 'Cs' },
      { name: 'JavaScript', mono: 'Js', note: 'Core' },
      { name: 'React.js', mono: 'Re', note: 'Core' },
      { name: 'TypeScript', mono: 'Ts', note: 'Core' },
      { name: 'Vite', mono: 'Vt' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'Lucide React', mono: 'Lr' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend and Data',
    subtitle: 'APIs, databases & persistence',
    skills: [
      { name: 'Node.js', mono: 'No', note: 'Core' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'SQLite', mono: 'Sq' },
      { name: 'IndexedDB', mono: 'Id' },
      { name: 'MongoDB', mono: 'Mg' },
    ],
  },
  {
    id: 'ai-viz',
    title: 'AI, Maps and Visualization',
    subtitle: 'Applied AI, vision & spatial charts',
    skills: [
      { name: 'Artificial Intelligence Fundamentals', mono: 'Ai', note: 'Core' },
      { name: 'Computer Vision', mono: 'Cv' },
      { name: 'Roboflow', mono: 'Rf' },
      { name: 'Web Speech API', mono: 'Ws' },
      { name: 'Leaflet.js', mono: 'Lf' },
      { name: 'OpenStreetMap', mono: 'Om' },
      { name: 'Recharts', mono: 'Rc' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools and Testing',
    subtitle: 'Containers, deployment & verification',
    skills: [
      { name: 'Docker', mono: 'Dk' },
      { name: 'Vercel', mono: 'Vc' },
      { name: 'Vitest', mono: 'Vs' },
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
    ],
  },
  {
    id: 'professional',
    title: 'Professional Skills',
    subtitle: 'Engineering mindset & collaboration',
    skills: [
      { name: 'Problem Solving', mono: 'Ps' },
      { name: 'Critical Thinking', mono: 'Ct' },
      { name: 'Communication', mono: 'Cm' },
      { name: 'MS Office', mono: 'Mo' },
    ],
  },
  {
    id: 'languages',
    title: 'Spoken Languages',
    subtitle: 'Bilingual communication',
    skills: [
      { name: 'English', mono: 'En', note: 'Fluent' },
      { name: 'Tamil', mono: 'Ta', note: 'Native' },
    ],
  },
];

export const skillEvidence: Record<string, string[]> = {
  C: ['Resume Programming Core'],
  'C++': ['Resume Programming Core'],
  Java: ['Personal Energy Waste Simulator', 'TNJUG Chapter Leader – PSNACET'],
  HTML: ['Global Chat Web', 'AccessIndia AI', 'Personal Energy Waste Simulator'],
  CSS: ['Global Chat Web', 'AccessIndia AI', 'Personal Energy Waste Simulator'],
  JavaScript: ['Global Chat Web', 'AccessIndia AI', 'Personal Energy Waste Simulator'],
  'React.js': ['Orbital Intelligence Platform', 'Global Chat Web', 'NIRVAAN – Drainage Intelligence'],
  TypeScript: ['Orbital Intelligence Platform', 'Global Chat Web', 'NIRVAAN – Drainage Intelligence'],
  Vite: ['Orbital Intelligence Platform', 'NIRVAAN – Drainage Intelligence'],
  'Tailwind CSS': ['Orbital Intelligence Platform', 'Global Chat Web', 'NIRVAAN – Drainage Intelligence'],
  'Lucide React': ['NIRVAAN – Drainage Intelligence'],
  'Node.js': ['Orbital Intelligence Platform', 'AccessIndia AI', 'Personal Energy Waste Simulator', 'Unstop: Node JS Certification'],
  'Express.js': ['AccessIndia AI', 'Orbital Intelligence Platform', 'Global Chat Web'],
  PostgreSQL: ['AccessIndia AI', 'Orbital Intelligence Platform', 'Global Chat Web'],
  SQLite: ['AccessIndia AI'],
  IndexedDB: ['NIRVAAN – Drainage Intelligence'],
  MongoDB: ['MongoDB Basics for Students', 'MongoDB Advanced Schema Design Patterns', 'MongoDB Resilient AI Strategy'],
  'Artificial Intelligence Fundamentals': ['Google Agent Fundamentals & Enterprise Agents', 'CII Applied ML and AI', 'Orbital Intelligence Platform'],
  'Computer Vision': ['AccessIndia AI'],
  Roboflow: ['AccessIndia AI'],
  'Web Speech API': ['AccessIndia AI'],
  'Leaflet.js': ['AccessIndia AI', 'NIRVAAN – Drainage Intelligence'],
  OpenStreetMap: ['AccessIndia AI', 'NIRVAAN – Drainage Intelligence'],
  Recharts: ['Orbital Intelligence Platform', 'NIRVAAN – Drainage Intelligence'],
  Docker: ['AccessIndia AI'],
  Vercel: ['NIRVAAN – Drainage Intelligence Deployment'],
  Vitest: ['NIRVAAN – Drainage Intelligence'],
  Git: ['All Portfolio Repositories'],
  GitHub: ['github.com/Aswinsudhan'],
  'Problem Solving': ['Resume Core Competency'],
  'Critical Thinking': ['HP LIFE: Critical Thinking in the AI Era'],
  Communication: ['TNJUG Chapter Leader – PSNACET', 'TEDxPSNACET Productions Team Member'],
  'MS Office': ['Resume Technical & Office Tools'],
  English: ['Junior Grade Typewriting English – First Class with Distinction'],
  Tamil: ['Native Language'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Education & Foundations',
    period: 'CBSE • B.Tech CSBS',
    synopsis: 'Schooling in Dindigul leading into Computer Science and Business Systems at PSNA College of Engineering and Technology.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'CBSE Foundations',
        description:
          'Completed Secondary Education (CBSE) at Shri Maharishi Vidya Mandir, Seelapadi, Dindigul and Senior Secondary Education (CBSE) at Achyutha Public School.',
        tags: ['CBSE', 'Dindigul'],
        runtime: 'Schooling',
        palette: amber,
      },
      {
        code: 'S01 E02',
        title: 'Entering B.Tech CSBS',
        description:
          'Pursuing B.Tech in Computer Science and Business Systems at PSNA College of Engineering and Technology, Dindigul.',
        tags: ['B.Tech CSBS', 'PSNACET'],
        runtime: 'Pursuing',
        palette: violet,
      },
      {
        code: 'S01 E03',
        title: 'Core Programming',
        description:
          'Built technical foundations across C, C++, Java, Computer Graphics, and Artificial Intelligence Fundamentals.',
        tags: ['C', 'C++', 'Java', 'AI Fundamentals'],
        runtime: 'Core Skills',
        palette: jade,
      },
    ],
  },
  {
    number: 2,
    title: 'Communities & Leadership',
    period: 'PSNACET Campus Roles',
    synopsis: 'Learning in public and contributing across Java developer communities, TEDx productions, and RPA club design.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'TNJUG Chapter Leader',
        description:
          'Serving as Chapter Leader – PSNACET for the Tamil Nadu Java User Group (TNJUG), supporting peer Java & software engineering discussions.',
        tags: ['TNJUG', 'PSNACET', 'Java'],
        runtime: 'Leadership',
        palette: crimson,
      },
      {
        code: 'S02 E02',
        title: 'TEDxPSNACET Productions',
        description:
          'Contributing as a Productions Team Member for TEDxPSNACET, assisting with behind-the-scenes production planning and execution.',
        tags: ['TEDxPSNACET', 'Productions Team'],
        runtime: 'Events',
        palette: amber,
      },
      {
        code: 'S02 E03',
        title: 'UiZera RPA Club Design',
        description:
          'Member of the Graphic Designing Team at UiZera RPA Club, designing digital visuals and communications for automation activities.',
        tags: ['UiZera RPA Club', 'Graphic Designing'],
        runtime: 'Design',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: 'Certifications & Upskilling',
    period: '14 Verified Credentials',
    synopsis: 'Structured courses and memberships spanning AI agents, machine learning, Node.js, MongoDB, and programming fundamentals.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'AI Agents & ML Tracks',
        description:
          'Completed Google Agent Fundamentals, Google Enterprise Agents and Use Cases, CII Applied Machine Learning and AI, and HP LIFE AI courses.',
        tags: ['Google', 'CII', 'HP LIFE'],
        runtime: 'AI & Agents',
        palette: crimson,
      },
      {
        code: 'S03 E02',
        title: 'Backend & MongoDB Schema',
        description:
          'Earned Unstop Node JS Certification alongside three MongoDB certifications covering basics, AI strategy, and advanced schema design patterns.',
        tags: ['Node.js', 'MongoDB', 'Unstop'],
        runtime: 'Data & APIs',
        palette: ocean,
      },
      {
        code: 'S03 E03',
        title: 'Diplomas & Memberships',
        description:
          'Earned Advanced Diploma in Computer Programming (A+), First Class with Distinction in English Typewriting, and IEI Student Membership.',
        tags: ['Diploma (A+)', 'IEI Member'],
        runtime: 'Foundations',
        palette: jade,
      },
    ],
  },
  {
    number: 4,
    title: 'Building Original Systems',
    period: '5 Verified Projects',
    synopsis: 'Hands-on engineering builds across orbital intelligence, accessibility AI, civic drainage, energy simulation, and real-time web.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'Orbital & Real-Time Web',
        description:
          'Built Orbital Intelligence Platform for orbital congestion and debris dashboards, and Global Chat Web for responsive real-time messaging.',
        tags: ['React.js', 'TypeScript', 'Node.js', 'WebSocket'],
        runtime: 'Space & Chat',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'AccessIndia & NIRVAAN',
        description:
          'Developed AccessIndia AI for accessible step-free discovery and NIRVAAN – Drainage Intelligence for civic reporting and hotspot tracking.',
        tags: ['Leaflet', 'OpenStreetMap', 'Computer Vision', 'Recharts'],
        runtime: 'Civic & Inclusive',
        palette: ocean,
      },
      {
        code: 'S04 E03',
        title: 'Energy Waste Simulator',
        description:
          'Built Personal Energy Waste Simulator with appliance-wise consumption calculation, tariff costing, and What-If savings simulation.',
        tags: ['Java', 'HTML', 'CSS', 'JavaScript'],
        runtime: 'Sustainability',
        palette: jade,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette; projectId?: string };

export const topPicks: TopPick[] = [
  {
    label: 'Space Tech Build',
    title: 'Orbital Intelligence',
    detail: 'Orbital congestion & space debris dashboards',
    palette: crimson,
    projectId: 'orbital-intelligence-platform',
  },
  {
    label: 'Inclusive AI Build',
    title: 'AccessIndia AI',
    detail: '23 Indian languages • CCTV parking & step-free maps',
    palette: ocean,
    projectId: 'accessindia-ai',
  },
  {
    label: 'Civic Tech Build',
    title: 'NIRVAAN',
    detail: 'Drainage photo reporting & simulated sensor detection',
    palette: amber,
    projectId: 'nirvaan-drainage-intelligence',
  },
  {
    label: 'Campus Leadership',
    title: 'TNJUG • PSNACET',
    detail: 'Chapter Leader for Tamil Nadu Java User Group',
    palette: violet,
  },
  {
    label: 'Simulation Build',
    title: 'Energy Simulator',
    detail: 'Appliance energy cost & What-If savings comparisons',
    palette: jade,
    projectId: 'personal-energy-waste-simulator',
  },
  {
    label: 'Real-Time Build',
    title: 'Global Chat Web',
    detail: 'Responsive real-time messaging & WebSocket rooms',
    palette: ocean,
    projectId: 'global-chat-web',
  },
];

/** Slides for the "▶ Play Intro" cinematic sequence — strictly verified facts. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Education',
    title: 'B.Tech · CSBS',
    lines: ['PSNA College of Engineering and Technology', 'Dindigul, Tamil Nadu, India'],
    chips: ['Pursuing', 'CSBS'],
  },
  {
    kicker: 'Skills',
    title: 'Core & Full-Stack',
    lines: ['C, C++, Java · React.js, TypeScript, Node.js', 'PostgreSQL, MongoDB, SQLite · Leaflet, Docker'],
    chips: ['Java', 'React.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    kicker: 'Leadership',
    title: 'Campus Roles',
    lines: [
      'TNJUG Chapter Leader – PSNACET',
      'TEDxPSNACET Member - Productions Team Member',
      'UiZera RPA Club – Graphic Designing Team',
    ],
  },
  {
    kicker: 'Projects',
    title: 'Five Originals',
    lines: [
      'Orbital Intelligence Platform · Global Chat Web',
      'AccessIndia AI · Personal Energy Waste Simulator',
      'NIRVAAN – Drainage Intelligence',
    ],
  },
  {
    kicker: 'Certified',
    title: '14 Credentials',
    lines: ['Google Agent Fundamentals · MongoDB Schema Design', 'CII Applied ML & AI · Unstop Node JS · HP LIFE'],
  },
  {
    kicker: 'Interests',
    title: 'Now Exploring',
    lines: ['Software Development · Artificial Intelligence · Automation · Open Source · Data Science · Space Technology'],
  },
];

export type ProfileId = 'aswin' | 'recruiter' | 'developer' | 'creative';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: 'aswin',
    name: 'Aswin',
    blurb: 'The full series, in order',
    color: '#e5132b',
    order: ['about', 'journey', 'originals', 'picks', 'skills', 'moments', 'story'],
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, credentials & skills first',
    color: '#4cc9ff',
    order: ['story', 'moments', 'skills', 'originals', 'about', 'journey', 'picks'],
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'Projects, stack & GitHub first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'moments', 'about', 'picks', 'story'],
  },
  {
    id: 'creative',
    name: 'Creative',
    blurb: 'The story arc & highlights first',
    color: '#ffb547',
    order: ['journey', 'picks', 'originals', 'moments', 'about', 'skills', 'story'],
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'The Pilot • B.Tech CSBS & vision', palette: violet },
  journey: {
    nav: 'Journey',
    card: 'My Journey',
    meta: `${seasons.length} Chapters • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`,
    palette: amber,
  },
  originals: { nav: 'Originals', card: 'My Projects', meta: `${projects.length} Originals • GitHub`, palette: crimson },
  picks: { nav: 'Top Picks', card: 'Top Picks', meta: 'Curated editorial highlights', palette: jade },
  skills: { nav: 'Skills', card: 'My Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: {
    nav: 'Moments',
    card: 'Top Moments',
    meta: `${achievements.length} Roles • ${certifications.length} Certifications`,
    palette: crimson,
  },
  story: { nav: 'Resume', card: 'The Full Story', meta: 'Web Resume • View & Print', palette: violet },
};
