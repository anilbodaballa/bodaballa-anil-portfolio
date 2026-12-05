export interface SkillItem {
  name: string;
  category: 'Languages' | 'Frontend' | 'Backend' | 'Cloud & DevOps' | 'Databases';
  level: string;
  accent: string;
  iconKey:
    | 'cpp'
    | 'java'
    | 'dsa'
    | 'html'
    | 'css'
    | 'javascript'
    | 'tailwind'
    | 'react'
    | 'nodejs'
    | 'express'
    | 'mysql'
    | 'postgres'
    | 'docker'
    | 'aws'
    | 'kubernetes'
    | 'git'
    | 'linux'
    | 'api';
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  hasLivePreview: boolean;
  visualType: 'freshrush' | 'cloudforge';
  metrics: { label: string; value: string }[];
  architectureSteps: { title: string; detail: string }[];
}

export interface TimelineItem {
  id: string;
  type: 'experience' | 'education';
  title: string;
  organization: string;
  location: string;
  period: string;
  badge: string;
  summary: string[];
  tags: string[];
}

export interface AchievementItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  category: 'Achievement' | 'Certification';
  issuer?: string;
}

export const PROFILE = {
  name: 'Bodaballa Anil',
  shortName: 'Anil',
  role: 'Full-Stack Developer & Cloud/DevOps Engineer',
  roles: [
    'Full-Stack Developer',
    'Cloud & DevOps Engineer',
    'AWS Container Architect',
    'MERN & SQL Systems Builder',
  ],
  tagline:
    'Architecting production-grade web applications and resilient AWS cloud infrastructure with modern JavaScript, Node.js, Docker, and automated CI/CD pipelines.',
  location: 'Phagwara, Punjab • Visakhapatnam, India',
  availability: 'Open to Software Engineering & Cloud/DevOps Roles',
  email: 'anilbodaballa5@gmail.com',
  phone: '+91-6302546680',
  github: 'https://github.com/anilbodaballa/',
  portfolioRepo: 'https://github.com/anilbodaballa/bodaballa-anil-portfolio',
  linkedin: 'https://linkedin.com/in/bodaballa-anil-a60789430/',
  avatarUrl: '/profile.jpg',
};

export const HERO_FLOATING_BADGES = [
  { label: 'React.js', color: '#22D3EE', position: 'top-4 -left-6 sm:-left-10', delay: 0 },
  { label: 'AWS ECS', color: '#3B82F6', position: 'top-10 -right-5 sm:-right-10', delay: 0.4 },
  { label: 'Docker', color: '#38BDF8', position: 'bottom-16 -left-6 sm:-left-12', delay: 0.8 },
  { label: 'Node.js', color: '#8B5CF6', position: 'bottom-6 -right-4 sm:-right-8', delay: 1.2 },
];

export const SKILLS: SkillItem[] = [
  {
    name: 'React.js',
    category: 'Frontend',
    level: 'SPA & State Architecture',
    accent: '#22D3EE',
    iconKey: 'react',
  },
  {
    name: 'JavaScript',
    category: 'Frontend',
    level: 'ES6+ Async & DOM',
    accent: '#3B82F6',
    iconKey: 'javascript',
  },
  {
    name: 'Tailwind CSS',
    category: 'Frontend',
    level: 'Glassmorphism & UI Systems',
    accent: '#22D3EE',
    iconKey: 'tailwind',
  },
  {
    name: 'HTML5',
    category: 'Frontend',
    level: 'Semantic & Accessible',
    accent: '#3B82F6',
    iconKey: 'html',
  },
  {
    name: 'CSS3',
    category: 'Frontend',
    level: 'Animations & Responsive Grid',
    accent: '#8B5CF6',
    iconKey: 'css',
  },
  {
    name: 'Node.js',
    category: 'Backend',
    level: 'Event-Driven Services',
    accent: '#22D3EE',
    iconKey: 'nodejs',
  },
  {
    name: 'Express.js',
    category: 'Backend',
    level: 'REST APIs & Middleware',
    accent: '#3B82F6',
    iconKey: 'express',
  },
  {
    name: 'REST APIs',
    category: 'Backend',
    level: 'JWT Auth & Webhooks',
    accent: '#8B5CF6',
    iconKey: 'api',
  },
  {
    name: 'AWS',
    category: 'Cloud & DevOps',
    level: 'ECS, ECR, EC2, S3, VPC, IAM',
    accent: '#3B82F6',
    iconKey: 'aws',
  },
  {
    name: 'Docker',
    category: 'Cloud & DevOps',
    level: 'Containerization & Multi-Stage',
    accent: '#22D3EE',
    iconKey: 'docker',
  },
  {
    name: 'Kubernetes',
    category: 'Cloud & DevOps',
    level: 'Container Orchestration',
    accent: '#8B5CF6',
    iconKey: 'kubernetes',
  },
  {
    name: 'Linux (Ubuntu)',
    category: 'Cloud & DevOps',
    level: 'Bash Scripting & Admin',
    accent: '#22D3EE',
    iconKey: 'linux',
  },
  {
    name: 'Git & GitHub',
    category: 'Cloud & DevOps',
    level: 'GitHub Actions CI/CD',
    accent: '#3B82F6',
    iconKey: 'git',
  },
  {
    name: 'MySQL',
    category: 'Databases',
    level: 'Relational Schema & Queries',
    accent: '#22D3EE',
    iconKey: 'mysql',
  },
  {
    name: 'PostgreSQL',
    category: 'Databases',
    level: 'Production Persistence',
    accent: '#3B82F6',
    iconKey: 'postgres',
  },
  {
    name: 'C++',
    category: 'Languages',
    level: 'OOP & Competitive Coding',
    accent: '#8B5CF6',
    iconKey: 'cpp',
  },
  {
    name: 'Java',
    category: 'Languages',
    level: 'Core & Object-Oriented',
    accent: '#3B82F6',
    iconKey: 'java',
  },
  {
    name: 'DSA',
    category: 'Languages',
    level: '150+ Consecutive Days',
    accent: '#22D3EE',
    iconKey: 'dsa',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'freshrush',
    title: 'FreshRush — Full-Stack Grocery Delivery Platform',
    subtitle: 'Multi-Role Commerce, Stripe Webhooks & Real-Time GPS Dispatch',
    date: 'Feb 2026',
    description:
      'Production-grade grocery delivery platform engineered with React, Node.js, Express, MySQL, and PostgreSQL—orchestrating Customer, Admin, and Delivery Partner workflows end to end.',
    highlights: [
      'Engineered Stripe payment workflows with webhook verification and Inngest asynchronous processing for automated payment confirmation and rider dispatch.',
      'Implemented real-time GPS tracking with Leaflet and OTP verification for secure last-mile delivery.',
      'Built an Admin operations dashboard featuring inventory CRUD, Cloudinary media management, order orchestration, rider assignment, and sales analytics.',
      'Deployed scalable services on Vercel with JWT authentication, centralized error handling, Winston/Morgan logging, and PostgreSQL persistence.',
    ],
    tech: [
      'React.js',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MySQL',
      'PostgreSQL',
      'Stripe',
      'Inngest',
      'Leaflet',
      'Vercel',
    ],
    githubUrl: 'https://github.com/anilbodaballa/',
    liveDemoUrl: 'https://github.com/anilbodaballa/',
    hasLivePreview: true,
    visualType: 'freshrush',
    metrics: [
      { label: 'Workflows', value: '3 Portals' },
      { label: 'Payments', value: 'Stripe + Inngest' },
      { label: 'Tracking', value: 'Leaflet GPS + OTP' },
    ],
    architectureSteps: [
      {
        title: 'Customer Checkout & Stripe Webhook',
        detail: 'Verified payment intent triggers Inngest background event pipeline.',
      },
      {
        title: 'Automated Rider Dispatch',
        detail: 'Async job assigns nearest delivery partner and updates order state.',
      },
      {
        title: 'Live Map & OTP Handshake',
        detail: 'Leaflet renders real-time rider coordinates with OTP confirmation at drop-off.',
      },
    ],
  },
  {
    id: 'cloudforge',
    title: 'CloudForge — Production-Grade AWS DevOps CI/CD Infrastructure',
    subtitle: 'Serverless ECS Fargate, GitHub Actions, ALB & CloudWatch Observability',
    date: 'Jan 2026',
    description:
      'Architected and deployed a cloud-native containerized application on AWS ECS Fargate with zero-downtime automated CI/CD, dynamic auto-scaling, and real-time telemetry.',
    highlights: [
      'Built an automated CI/CD pipeline with GitHub Actions to build Docker images, push to Amazon ECR, and trigger rolling ECS Fargate deployments.',
      'Configured an Application Load Balancer (ALB) with health checks and intelligent traffic routing for high availability.',
      'Implemented CPU-utilization auto-scaling policies so container tasks dynamically scale under traffic surges.',
      'Integrated CloudWatch centralized logging, custom metric alarms, and SNS notifications for automated incident alerting.',
    ],
    tech: [
      'AWS ECS Fargate',
      'Amazon ECR',
      'ALB',
      'CloudWatch',
      'SNS',
      'IAM',
      'Docker',
      'GitHub Actions',
      'Linux',
      'Git',
    ],
    githubUrl: 'https://github.com/anilbodaballa/',
    hasLivePreview: false,
    visualType: 'cloudforge',
    metrics: [
      { label: 'Compute', value: 'ECS Fargate' },
      { label: 'Pipeline', value: 'GitHub Actions → ECR' },
      { label: 'Observability', value: 'CloudWatch + SNS' },
    ],
    architectureSteps: [
      {
        title: 'Git Push → Docker Build → ECR',
        detail: 'GitHub Actions builds immutable container image and pushes tagged artifact to Amazon ECR.',
      },
      {
        title: 'ECS Fargate + ALB Routing',
        detail: 'Rolling service update spins up healthy tasks behind Application Load Balancer.',
      },
      {
        title: 'Auto-Scaling & CloudWatch Alerts',
        detail: 'CPU threshold policies scale tasks automatically while SNS dispatches alarm alerts.',
      },
    ],
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'aws-internship',
    type: 'experience',
    title: 'AWS Cloud & DevOps Hands-On Experience',
    organization: 'Virtual Experience Internship',
    location: 'Remote • Cloud Infrastructure',
    period: 'Dec 2025',
    badge: 'Cloud & DevOps',
    summary: [
      'Gained hands-on experience across core AWS services including EC2, S3, IAM, and VPC with a focus on secure cloud resource management.',
      'Deployed and managed applications on Amazon EC2 Linux instances using Bash commands and shell scripting for administration and automation.',
      'Applied DevOps workflows using Git/GitHub, Docker, CI/CD pipelines, and AWS least-privilege IAM security principles.',
    ],
    tags: ['AWS EC2', 'S3', 'IAM', 'VPC', 'Linux', 'Bash', 'Docker', 'CI/CD'],
  },
  {
    id: 'lpu',
    type: 'education',
    title: 'B.Tech in Computer Science & Engineering',
    organization: 'Lovely Professional University',
    location: 'Phagwara, Punjab',
    period: 'Aug 2023 – Present',
    badge: 'CGPA: 6.3',
    summary: [
      'Focused on Data Structures & Algorithms, DBMS, Operating Systems, Full-Stack Web Engineering, and Cloud/DevOps architectures.',
      'Active participant in hackathons and technical speaking events including BinaryBlitz and Spectra.',
    ],
    tags: ['CSE', 'DSA', 'DBMS', 'Full-Stack', 'Cloud Computing'],
  },
  {
    id: 'narayana',
    type: 'education',
    title: 'Intermediate (MPC / PCM)',
    organization: 'Narayana Junior College',
    location: 'Marikavalasa, Visakhapatnam',
    period: 'Aug 2021 – May 2023',
    badge: '92.7%',
    summary: [
      'Completed higher secondary education in Physics, Chemistry, and Mathematics with strong analytical and problem-solving distinction.',
    ],
    tags: ['Mathematics', 'Physics', 'Chemistry', '92.7%'],
  },
  {
    id: 'st-joseph',
    type: 'education',
    title: 'Matriculation (Class X)',
    organization: "St. Joseph's School",
    location: 'PSR Puram, Vizianagaram',
    period: 'Apr 2015 – Mar 2021',
    badge: '81.6%',
    summary: [
      'Built foundational academic discipline across mathematics, science, and computer fundamentals.',
    ],
    tags: ['Foundation', '81.6%'],
  },
];

export const ACHIEVEMENTS_AND_CERTS: AchievementItem[] = [
  {
    id: 'spectra-speaking',
    title: '3rd Place — Public Speaking (Spectra Event)',
    subtitle: 'Recognized at Lovely Professional University for impactful technical communication and presentation.',
    date: 'Feb 2026',
    category: 'Achievement',
    issuer: 'LPU Spectra',
  },
  {
    id: 'dsa-streak',
    title: 'Problem-Solving Badge (150+ Day Streak)',
    subtitle: 'Completed 150+ consecutive days of Data Structures and Algorithms practice in 2025.',
    date: 'Jan 2025',
    category: 'Achievement',
    issuer: 'DSA Consistency',
  },
  {
    id: 'iot-nptel',
    title: 'Internet of Things — NPTEL Certification',
    subtitle: 'Completed certified coursework covering IoT protocols, edge sensing, and connected systems.',
    date: 'Apr 2026',
    category: 'Certification',
    issuer: 'NPTEL',
  },
  {
    id: 'cpp-oop',
    title: 'Object-Oriented Programming using C++',
    subtitle: 'Summer Training intensive covering memory management, polymorphism, templates, and STL.',
    date: 'Jun 2025',
    category: 'Certification',
    issuer: 'Summer Training',
  },
  {
    id: 'binaryblitz',
    title: 'BinaryBlitz Web Hackathon',
    subtitle: 'Built rapid full-stack web solutions under hackathon time constraints.',
    date: 'Mar 2024',
    category: 'Certification',
    issuer: 'Coding Ninjas',
  },
  {
    id: 'freecodecamp',
    title: 'Responsive Web Design Certification',
    subtitle: 'Mastered modern CSS Grid, Flexbox, semantic HTML, and accessible responsive interfaces.',
    date: 'Oct 2023',
    category: 'Certification',
    issuer: 'freeCodeCamp',
  },
];
