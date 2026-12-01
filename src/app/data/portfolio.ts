import { IconName } from '../shared/icon';

/* --------------------------------------------------------------------------
 * All site content lives here. Edit this file to update the portfolio.
 * ------------------------------------------------------------------------ */

export const PROFILE = {
  firstName: 'Ahamed',
  lastName: 'Nishar',
  fullName: 'Ahamed Nishar K S',
  initials: 'AN',
  role: 'Full-Stack Developer',
  /** Rotating titles in the hero typing effect. */
  roles: ['Full-Stack Developer', 'Angular Developer', 'Node.js API Developer', 'Cloud Solutions Builder'],
  intro:
    'I build fast, reliable business web apps with Angular, Node.js and PostgreSQL — from clean, responsive interfaces to secure APIs and production deployments.',
  location: 'Kadayanallur, Tamil Nadu, India',
  email: 'ahamednisharks@gmail.com',
  phone: '+91 86083 06794',
  phoneHref: 'tel:+918608306794',
  linkedin: 'https://www.linkedin.com/in/ahamed-nishar-ksan/',
  /** Add your GitHub profile URL here to show the GitHub icon everywhere. */
  github: '',
  resumeUrl: 'Ahamed-Nishar-Resume.pdf',
  /** Used to compute "years of experience" automatically. */
  careerStart: new Date(2023, 2, 1), // March 2023
  photo: 'images/nishar-hero.webp',
  avatar: 'images/nishar-avatar.webp',
};

export function yearsOfExperience(now = new Date()): number {
  const ms = now.getTime() - PROFILE.careerStart.getTime();
  return Math.max(1, Math.floor(ms / (365.25 * 24 * 60 * 60 * 1000)));
}

export interface NavLink {
  id: string;
  label: string;
}

export const NAV_LINKS: NavLink[] = [
  { id: 'home', label: 'Home' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export interface SocialLink {
  label: string;
  url: string;
  icon: IconName;
  external: boolean;
}

export function socialLinks(): SocialLink[] {
  const links: SocialLink[] = [
    { label: 'LinkedIn', url: PROFILE.linkedin, icon: 'linkedin', external: true },
    { label: 'GitHub', url: PROFILE.github, icon: 'github', external: true },
    { label: 'Email', url: `mailto:${PROFILE.email}`, icon: 'mail', external: false },
    { label: 'Phone', url: PROFILE.phoneHref, icon: 'phone', external: false },
  ];
  return links.filter((l) => !!l.url);
}

/* ---------------------------------- Skills ---------------------------------- */

export interface Skill {
  name: string;
  category: string;
  /** 0–100, drives the progress bar. Adjust to taste. */
  level: number;
  color: string;
  /** Either a short text badge (e.g. "TS") or an icon / the Angular logo. */
  badge: { text: string; ink?: string } | { icon: IconName } | { logo: 'angular' };
}

export const SKILLS: Skill[] = [
  { name: 'Angular', category: 'Frontend Framework', level: 90, color: '#dd0031', badge: { logo: 'angular' } },
  { name: 'TypeScript', category: 'Typed JavaScript', level: 85, color: '#3178c6', badge: { text: 'TS' } },
  { name: 'Node.js', category: 'Backend & APIs', level: 85, color: '#5fa04e', badge: { icon: 'server' } },
  { name: 'PostgreSQL', category: 'Database Design', level: 80, color: '#336791', badge: { icon: 'database' } },
  { name: 'JavaScript', category: 'Core Language', level: 85, color: '#f7df1e', badge: { text: 'JS', ink: '#111' } },
  { name: 'SCSS', category: 'Styling & Layouts', level: 85, color: '#cf649a', badge: { icon: 'palette' } },
  { name: 'MySQL', category: 'Relational Database', level: 70, color: '#00758f', badge: { icon: 'database' } },
  { name: 'Git & GitHub', category: 'Version Control', level: 80, color: '#f05032', badge: { icon: 'git-branch' } },
];

export const TOOLS: string[] = [
  'RESTful APIs',
  'JWT Auth',
  'Joi Validation',
  'Reactive Forms',
  'File Uploads',
  'PDF Generation',
  'Unit Testing',
  'QA & Prod Deployment',
  'Jira',
  'Coda',
  'Agile / Scrum',
];

/* -------------------------------- Experience -------------------------------- */

export interface Job {
  /** Short text shown in the company logo tile. */
  logo: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export const EXPERIENCE: Job[] = [
  {
    logo: 'iS',
    role: 'Full-Stack Developer',
    company: 'iSquare Business Solution Pvt. Ltd',
    location: 'Madurai, Tamil Nadu',
    period: 'Mar 2023 — Present',
    current: true,
    summary:
      'Building and shipping end-to-end business applications for clients in construction, print retail and apparel.',
    highlights: [
      'Own features end to end — UI, RESTful APIs, testing, deployment and feedback iterations.',
      'Work directly with clients to gather and clarify requirements, then deliver tailored solutions.',
      'Set up new servers and manage QA and production environments and deployments.',
      'Design PostgreSQL schemas and migrations; secure APIs with JWT auth and Joi validation.',
      'Work in Agile sprints — sprint planning, daily stand-ups and retrospectives.',
    ],
    stack: ['Angular', 'Node.js', 'PostgreSQL', 'TypeScript', 'SCSS'],
  },
];

export interface Education {
  degree: string;
  school: string;
  location: string;
  period: string;
}

export const EDUCATION: Education[] = [
  {
    degree: 'B.E. Computer Science & Engineering',
    school: 'S.V.C College of Engineering',
    location: 'Puliyangudi, Tamil Nadu',
    period: 'Jun 2019 — Apr 2022',
  },
];

export const LANGUAGES = [
  { name: 'Tamil', level: 'Native', dots: 5 },
  { name: 'English', level: 'Professional', dots: 4 },
];

export const HOBBIES = [
  { label: 'DIY & culinary content', icon: 'sparkles' as IconName },
  { label: 'Strategy & multiplayer games', icon: 'gamepad' as IconName },
];

/* --------------------------------- Projects --------------------------------- */

export type MockupKind = 'construction' | 'xerox' | 'clothes';

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  features: string[];
  stack: string[];
  mockup: MockupKind;
  /** Accent used by the illustrated preview. */
  color: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'construction-planner',
    title: 'Construction Planner',
    category: 'Construction Management Platform',
    description:
      'A planner for construction engineers to estimate budgets, plan tasks, track material usage and monitor daily progress across multiple sites and jobs.',
    highlights: [
      'Developed the UI and RESTful APIs for CRUD screens, including the site and job management modules.',
      'Designed and implemented file uploads, dynamic form arrays and PDF generation scripts.',
      'Worked directly with clients to gather and clarify requirements and shipped tailored changes.',
      'Deployed and managed QA and production environments, including setting up new servers.',
      'Handled features end to end — testing, deployment and feedback iterations.',
    ],
    features: ['Budget estimation', 'Task planning', 'Material tracking', 'Approval workflows', 'Site progress', 'PDF reports'],
    stack: ['Angular', 'Node.js', 'PostgreSQL'],
    mockup: 'construction',
    color: '#f59e0b',
  },
  {
    id: 'xerox-management',
    title: 'Xerox Management Tool',
    category: 'Retail Operations & Billing',
    description:
      'An operations suite for Xerox shops covering raw-material stock, billing, expense tracking and e-invoice generation, with detailed reports and transaction management.',
    highlights: [
      'Developed and enhanced the Stock Adjustment and Billing screens for smooth day-to-day shop operations.',
      'Designed and implemented Reports and Transaction management screens for actionable insights.',
      'Built both UI and API for key modules for a smooth experience and robust backend.',
      'Collaborated with clients to validate requirements and resolve challenges quickly.',
      'Managed deployments and maintained QA and production environments.',
    ],
    features: ['Stock management', 'Billing', 'Expense tracking', 'E-invoicing', 'Reports', 'Transactions'],
    stack: ['Angular', 'Node.js', 'PostgreSQL'],
    mockup: 'xerox',
    color: '#3b82f6',
  },
  {
    id: 'clothes-management',
    title: 'Clothes Management System',
    category: 'Apparel ERP — Purchase to Sales',
    description:
      'A web application that manages the full lifecycle of clothing operations — purchase, production, inventory and sales — with accurate tracking and efficient workflows.',
    highlights: [
      'Developed a fully responsive UI using Angular.',
      'Designed and implemented the database schema and migrations in PostgreSQL.',
      'Built modules for purchase orders, inventory, production estimates and sales transactions.',
      'Implemented JWT-based authentication for secure access control.',
      'Created returns management and reconciliation modules.',
      'Validated and sanitized API requests with the Joi validator.',
    ],
    features: ['Purchase orders', 'Production estimates', 'Inventory', 'Sales', 'Returns', 'JWT auth'],
    stack: ['Angular', 'Node.js', 'PostgreSQL', 'JWT', 'Joi'],
    mockup: 'clothes',
    color: '#a855f7',
  },
];

export const MARQUEE_ITEMS = [
  'Angular',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'REST APIs',
  'SCSS',
  'MySQL',
  'JWT Auth',
  'Git',
  'Agile',
];
