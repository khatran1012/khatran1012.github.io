export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'iot' | 'frontend' | 'enterprise';
  domain?: string;
  relatedLinks?: { label: string; url: string }[];
  period?: string;
  company?: string;
  description: string;
  highlights: string[];
  technologies: string[];
  featured?: boolean;
  previewImage?: string;
  previewVideo?: string;
  sourceUrl?: string;
  caseSummary?: { problem: string; action: string; result: string };
}

export interface Experience {
  id: string;
  period: string;
  role: string;
  company: string;
  summary?: string;
  responsibilities: string[];
  technologies?: string[];
  isCurrent?: boolean;
}

export interface Strength {
  title: string;
  description: string;
  icon: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  details: string[];
  isCertificate?: boolean;
}

export interface SkillItem {
  name: string;
  tag?: string;
}

export interface SkillCategory {
  name: string;
  skills: SkillItem[];
}

export interface ArchitecturalLayer {
  id: string;
  number: string;
  name: string;
  slabLabel: string; // DESIGN / LOGIC / BRIDGE / PERSISTENCE / SYSTEM
  chipCaption: string;
  experienceContext: string;
  signalLabel: string;
  title: string;
  description: string;
  technologies: string[];
  architecturalRole: string;
  engineeringRationale: string;
  tradeoffs: string;
  metrics: string;
  color: string;
  heightOffset: number; // For 3D exploded view
}

export interface SimulationSpec {
  id: string;
  number: string;
  title: string;
  category: string;
  problemSummary: string;
  vulnerableExplanation: string;
  solutionExplanation: string;
  keyMetric: string;
}

export const EXHIBITION_LAYERS: ArchitecturalLayer[] = [
  {
    id: 'layer-surface', number: '01', name: 'SURFACE & INTERACTION', slabLabel: 'DESIGN',
    chipCaption: 'REACT / TYPESCRIPT', signalLabel: 'UI EVENTS',
    title: 'Product Interfaces & Enterprise Frontend',
    description: 'I build React and TypeScript operational portals at Techera, reusable enterprise interfaces at NashTech, and modular AEM components for Techcombank. My frontend work connects responsive layouts, accessible interactions and practical product workflows.',
    experienceContext: 'Techera: Admin and B2B/OTA portals. NashTech: enterprise React/Angular interfaces and Virtual Vietnam with Three.js. Techcombank: reusable AEM modules, technical SEO and accessibility.',
    technologies: ['React', 'TypeScript', 'Ant Design', 'Angular', 'AEM', 'Three.js', 'A11y'],
    architecturalRole: 'Turns product workflows into reusable interfaces that communicate with application state and backend APIs.',
    engineeringRationale: 'Reusable components and clear UI states help keep complex operational screens consistent. Responsive and cross-browser work carries through from Sutrix and TMA to later enterprise projects.',
    tradeoffs: 'Rich interfaces add rendering and bundle cost. I balance interaction detail with readable layouts, reusable components and frontend performance work.',
    metrics: 'Experience: enterprise UI & operational portals', color: '#38efd8', heightOffset: 2.2,
  },
  {
    id: 'layer-state', number: '02', name: 'STATE & SYNCHRONIZATION', slabLabel: 'LOGIC',
    chipCaption: 'RXJS / NGRX', signalLabel: 'STATE UPDATES',
    title: 'Application State & Reactive Workflows',
    description: 'I work with RxJS, NgRx, Redux and Angular Services across commerce and enterprise applications: shopping carts, product filters, authentication state and FMCG operations screens.',
    experienceContext: 'Vertis / Marina Bay Sands: React, Next.js and Redux commerce flows. Freelance: Angular, NgRx and RxJS storefronts. NashTech / ONESS: Angular Services and RxJS for enterprise workflows.',
    technologies: ['RxJS', 'NgRx', 'Redux', 'Angular Services', 'React', 'Next.js'],
    architecturalRole: 'Coordinates user input, application state and API responses before presenting the next UI state.',
    engineeringRationale: 'A deliberate state model keeps cart, filtering and operations screens understandable as asynchronous data arrives. Reactive streams suit the Angular workflows in my project experience.',
    tradeoffs: 'A shared store adds structure and maintenance. Local state is sufficient for simple screens; cross-screen workflows benefit from explicit state ownership.',
    metrics: 'Experience: commerce & enterprise state', color: '#70bfff', heightOffset: 1.1,
  },
  {
    id: 'layer-boundary', number: '03', name: 'BOUNDARY & PROTOCOLS', slabLabel: 'BRIDGE',
    chipCaption: 'GOLANG / MQTT', signalLabel: 'API / MQTT',
    title: 'Golang APIs & Integration Boundaries',
    description: 'At Techera I develop Golang services and public REST/OpenAPI endpoints for OTA integrations, alongside MQTT communication with IoT edge gateways. Earlier commerce projects included payment, shipping and Shopify Admin API integrations.',
    experienceContext: 'Techera: Gin services, OTA channels including Klook/Traveloka, and MQTT gateways. Vertis / freelance: REST APIs, payment gateways, shipping services and Shopify integrations.',
    technologies: ['Golang', 'Gin', 'REST APIs', 'OpenAPI / Swagger', 'MQTT', 'Shopify Admin API'],
    architecturalRole: 'Connects operational portals, external partners and edge devices through explicit service interfaces.',
    engineeringRationale: 'Request validation and documented contracts clarify responsibility at the boundary between partner traffic, internal services and devices.',
    tradeoffs: 'External systems evolve independently. Integration contracts need validation and error handling without coupling each partner to internal implementation details.',
    metrics: 'Experience: OTA, commerce & IoT integration', color: '#ffb86b', heightOffset: 0,
  },
  {
    id: 'layer-data', number: '04', name: 'TRANSACTION & INTEGRITY', slabLabel: 'PERSISTENCE',
    chipCaption: 'POSTGRES / REDIS', signalLabel: 'TRANSACTIONS',
    title: 'Ticket Transactions & Inventory Integrity',
    description: 'At Techera I work with PostgreSQL, SQLC, Redis and transactional backend services for ticket orders and inventory. Row-level locks and distributed locking protect concurrent ticket consumption and stock updates.',
    experienceContext: 'Techera: theme park ticketing and access control, ACID transaction handling, Redis locks and PostgreSQL SELECT FOR UPDATE to address double-spending and overselling.',
    technologies: ['PostgreSQL', 'SQLC', 'Redis', 'SELECT FOR UPDATE', 'ACID Transactions', 'RabbitMQ'],
    architecturalRole: 'Persists orders and ticket state while coordinating concurrent changes to shared inventory and entitlements.',
    engineeringRationale: 'Database transactions and row locks keep related state changes together. Redis supports distributed coordination; the database remains responsible for durable transactional integrity.',
    tradeoffs: 'Locking protects shared resources but can increase contention. Transaction boundaries and lock scope need to stay narrow under concurrent demand.',
    metrics: 'Experience: ticketing & concurrency control', color: '#65efb1', heightOffset: -1.1,
  },
  {
    id: 'layer-edge', number: '05', name: 'PHYSICAL SUBSTRATE & EDGE', slabLabel: 'SYSTEM',
    chipCaption: 'EDGE / AUTO SYNC', signalLabel: 'EDGE SYNC',
    title: 'Offline-First Gateways & Physical Access',
    description: 'I develop Golang IoT gateways for turnstiles and scanners at Techera, using local caching and MQTT synchronization to support gate operation during central network interruptions. My deployment experience also includes Docker, Nginx and SSL configuration.',
    experienceContext: 'Techera: offline-first IoT gateway synchronization and physical access control. Freelance deployments: Linode, AWS and Vercel with domain, Nginx and SSL setup.',
    technologies: ['Golang', 'MQTT', 'Local Edge Cache', 'Turnstiles / Scanners', 'Docker', 'Nginx'],
    architecturalRole: 'Bridges central ticket state and on-site hardware, retaining a local operating path during connectivity loss.',
    engineeringRationale: 'Gate decisions cannot depend on an uninterrupted WAN connection. Local caching and later synchronization separate immediate physical access from central reconciliation.',
    tradeoffs: 'Offline availability delays central visibility. Local state, synchronization and reconciliation must account for interruptions and concurrent use.',
    metrics: 'Experience: offline operation & deployment', color: '#c0a2ff', heightOffset: -2.2,
  },
];

export const SIMULATION_SPECS: SimulationSpec[] = [
  {
    id: 'sim-race-condition',
    number: 'SIM 01',
    title: 'API Race Condition & Stale Packet Elimination',
    category: 'Frontend State Architecture',
    problemSummary: 'Rapid user keystrokes trigger requests A and B. By default, request A takes 750ms and request B takes 250ms, starting 100ms later. Change their delays to compare completion orders. Without protection, Request A resolves last, overwriting the UI with stale data.',
    vulnerableExplanation: 'Standard `useEffect` or unmanaged promises resolve indiscriminately in arrival order, causing subtle, hard-to-reproduce bugs in search and filter interfaces.',
    solutionExplanation: 'Compare two independent strategies: AbortController cancels the delayed mock request; Request ID allows completion but ignores results from older requests. This demo uses promises and timers rather than a network API.',
    keyMetric: 'Real promises • Configurable latency',
  },
  {
    id: 'sim-distributed-lock',
    number: 'SIM 02',
    title: 'High-Concurrency Distributed Lock & Anti-Fraud',
    category: 'Backend & Data Integrity',
    problemSummary: 'Two visitors attempt to scan the exact same QR ticket at Turnstile Gate 1 and Gate 2 within 4 milliseconds of each other during peak festival admission.',
    vulnerableExplanation: 'Naive "read-then-update" patterns allow both concurrent threads to see ticket status as "UNUSED" simultaneously, resulting in double-spending and loss of gate security.',
    solutionExplanation: 'Conceptual model: PostgreSQL SELECT FOR UPDATE serializes consumption in a transaction. Redis can provide an optional early rejection lease; it needs a unique ownership token and atomic compare-and-delete release. A lease expiring must never replace database enforcement.',
    keyMetric: 'Conceptual • Serialized consumption',
  },
  {
    id: 'sim-edge-offline',
    number: 'SIM 03',
    title: 'Offline-First Edge Gateway & Resilient Replay',
    category: 'IoT & Edge Architecture',
    problemSummary: 'The physical amusement park suffers a sudden optical fiber WAN severed link. 1,000 visitors are actively waiting in line at the turnstiles.',
    vulnerableExplanation: 'Cloud-dependent access systems freeze immediately, locking physical turnstiles, halting queues, and creating mass crowd distress.',
    solutionExplanation: 'Conceptual design: validate the signed ticket snapshot and its expiry, then atomically mark local usage and persist an outbox event before requesting the relay. Replay with stable event IDs and central deduplication after acknowledgement. Independent offline gateways cannot guarantee global single-use without partitioning tickets or shared coordination. A relay failure after commit requires reconciliation; it must not silently make the ticket reusable.',
    keyMetric: 'Conceptual • Persist before actuation',
  },
];

export const PERSONAL_INFO = {
  name: 'Kha Tran',
  fullName: 'Trần Đình Kha',
  role: 'Software Engineer',
  email: 'khatran1012@gmail.com',
  phone: '+84326004229',
  displayPhone: '+84 326 004 229',
  location: 'Ho Chi Minh City, Vietnam',
  website: import.meta.env.VITE_SITE_URL,
  linkedin: 'https://www.linkedin.com/in/khatran1012/',
  github: 'https://github.com/khatran1012',
  avatarUrl: './avatar.png',
  cvPdfUrl: './Kha_Tran_Software_Engineer_CV.pdf',
  bio: `I am a Fullstack Developer with a deep passion for user-centered design and robust system engineering. My focus is on crafting end-to-end digital solutions—from responsive, visually engaging, and highly functional user interfaces (React, TypeScript) to resilient, high-concurrency backend architectures and IoT edge gateways (Golang, PostgreSQL, MQTT). Known for my adaptability, diligence, and continuous drive to refine both technical and collaborative skills, I thrive on taking on complex challenges in dynamic environments where I can deliver impactful, reliable products and contribute to collective engineering growth.`,
};

export const STRENGTHS: Strength[] = [
  {
    title: 'Friendly & Collaborative',
    description: 'Easily build good relationships with teammates and contribute to a positive, high-trust engineering working environment.',
    icon: 'Users',
  },
  {
    title: 'Fast Adaptability',
    description: 'Quickly adjust to company culture, agile workflows, and dynamic new working styles with resilience.',
    icon: 'Zap',
  },
  {
    title: 'Project Responsiveness',
    description: 'Able to catch up with high-pressure project demands rapidly, ensuring critical milestones are delivered on time.',
    icon: 'Clock',
  },
  {
    title: 'Quick Learner with New Tech',
    description: "Adapt well to the company's tech stack and new tooling, allowing smooth and rapid integration into ongoing and greenfield projects.",
    icon: 'Sparkles',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'Architecture & Leadership',
    skills: [
      { name: 'System Design', tag: 'End-to-End Architecture' },
      { name: 'High-Concurrency & Fault-Tolerant Architecture', tag: 'Distributed Systems' },
      { name: 'ACID & Distributed Locking', tag: 'SELECT FOR UPDATE & Redis' },
      { name: 'Technical Trade-offs', tag: 'Engineering Decisions' },
      { name: 'Production Debugging', tag: 'Root Cause Analysis' },
      { name: 'Code Review & Security', tag: 'DevSecOps & Hardening' },
      { name: 'Team Mentoring (10+ Engineers)', tag: 'Tech Leadership' },
    ],
  },
  {
    name: 'Backend & IoT (Deep Focus)',
    skills: [
      { name: 'Golang (Gin, SQLC)', tag: 'High-Concurrency APIs' },
      { name: 'Microservices', tag: 'Fault-Tolerant Services' },
      { name: 'REST / OpenAPI', tag: 'OTA & Partner Endpoints' },
      { name: 'MQTT (Offline-First IoT Edge Gateway)', tag: 'Turnstiles & Scanners' },
      { name: '.NET Blazor / Razor Pages', tag: 'Enterprise Web Integration' },
    ],
  },
  {
    name: 'Frontend Architecture',
    skills: [
      { name: 'TypeScript & JavaScript (ES6+)', tag: 'Type-Safe Engineering' },
      { name: 'React & Next.js', tag: 'SSR / SSG & Portals' },
      { name: 'Angular (v14+)', tag: 'Enterprise Applications' },
      { name: 'Redux / NgRx / RxJS', tag: 'Complex State Management' },
      { name: 'React Native Web (PWA)', tag: 'Cross-Platform Web Apps' },
      { name: 'Three.js', tag: 'Interactive 3D / 360°' },
      { name: 'Tailwind CSS / Ant Design / Material UI', tag: 'Responsive Design Systems' },
      { name: 'WCAG A11y', tag: 'Accessibility & Technical SEO' },
    ],
  },
  {
    name: 'Data, Messaging & Cloud',
    skills: [
      { name: 'PostgreSQL & Redis', tag: 'Transactions & Caching' },
      { name: 'RabbitMQ', tag: 'Quorum Queues & DLQ' },
      { name: 'Docker & Nginx', tag: 'Containerization & Reverse Proxy' },
      { name: 'AWS / Vercel / Linode / Firebase', tag: 'Cloud Hosting & SSL' },
      { name: 'AEM & Shopify', tag: 'Enterprise CMS & Commerce' },
      { name: 'Umbraco / Drupal / Moodle', tag: 'CMS & LMS Integrations' },
    ],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-techera',
    period: '04/2026 - Present',
    role: 'TECH LEAD & FULLSTACK ENGINEER',
    company: 'Techera Solutions',
    isCurrent: true,
    summary: 'Lead a ~10 member engineering team across 3 mission critical products (Theme Park Ticketing, IoT Access Control, and POS System).',
    responsibilities: [
      'Lead a ~10 member engineering team across 3 mission critical products (Theme Park Ticketing, IoT Access Control, and POS System), owning system design, architectural trade-offs, code quality/security reviews, and cross-team delivery aligned with business goals.',
      'Architected fault-tolerant backend microservices (Golang, PostgreSQL, Redis, RabbitMQ) and an Offline-First IoT Edge Gateway (MQTT) to guarantee zero-downtime gate and point-of-sale operations during network disruptions.',
      'DevSecOps & Hardening: Enforced isolated DB networks in PROD, non-anonymous EMQX auth, constant-time webhook secret verification, strict CORS, Redis rate limiting, JWT blacklist, and .env/secret isolation from Git.',
    ],
    technologies: ['Golang', 'Gin', 'SQLC', 'PostgreSQL', 'Redis', 'RabbitMQ', 'MQTT', 'EMQX', 'React', 'TypeScript', 'Docker', 'Jenkins', 'Harbor', 'Nginx', 'Ant Design'],
  },
  {
    id: 'exp-freelance',
    period: '03/2023 - 10/2025',
    role: 'FRONT-END DEVELOPER (Contract / Freelance)',
    company: 'Techcombank & Vertis Digital Singapore',
    summary: 'Partnered directly with business stakeholders on enterprise contracts for Techcombank (Banking) and Vertis Digital Singapore (Hospitality/Ticketing).',
    responsibilities: [
      'Partnered directly with business stakeholders on enterprise contracts for Techcombank (Banking) and Vertis Digital Singapore (Hospitality/Ticketing), delivering high-conversion web platforms using React, Next.js, and Shopify.',
      'Owned end-to-end cloud deployment and infrastructure reliability on AWS, Linode, and Firebase with Nginx reverse proxies, custom domains and SSL hardening.',
    ],
    technologies: ['React', 'Next.js', 'Angular', 'NgRx', 'RxJS', 'Shopify', 'Firebase', 'AWS', 'Linode', 'Vercel', 'Nginx', 'SSL'],
  },
  {
    id: 'exp-nashtech',
    period: '2018 - 2022',
    role: 'FRONT-END DEVELOPER',
    company: 'NashTech VN',
    summary: 'Delivered multi-domain enterprise solutions (FMCG, EdTech, Engineering/Inspection) for international clients in the UK and Vietnam under Scrum.',
    responsibilities: [
      'Delivered multi-domain enterprise solutions (FMCG, EdTech, Engineering/Inspection) for international clients in the UK and Vietnam under Scrum (Jira, Azure DevOps), translating business requirements into scalable UI architectures.',
      'Enforced WCAG Accessibility (A11y), technical SEO, and cross-platform maintainability across React, Angular, Tailwind CSS, and backend/CMS integrations (Umbraco, Drupal, Moodle, Docker, PostgreSQL, Fliplet).',
    ],
    technologies: ['ReactJs', 'Angular', 'Tailwind CSS', 'Three.js', 'Umbraco', 'Drupal', 'Moodle', 'Docker', 'PostgreSQL', 'Fliplet', 'WCAG A11y'],
  },
  {
    id: 'exp-tma',
    period: '2017 - 2018',
    role: 'FRONT-END DEVELOPER',
    company: 'TMA Solutions',
    summary: 'Engineered cross-browser responsive frontend modules for global clients.',
    responsibilities: [
      'Developed and maintained front-end functionality of websites with high code quality.',
      'Built websites with HTML, CSS, Vanilla JavaScript, and Angular compatible across diverse web browsers (cross-browser).',
    ],
    technologies: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Angular', 'Cross-browser'],
  },
  {
    id: 'exp-sutrix',
    period: '2016 - 2017',
    role: 'FRONT-END DEVELOPER',
    company: 'Sutrix Solutions',
    summary: 'Started professional frontend engineering career specializing in cross-browser compatibility and web standards.',
    responsibilities: [
      'Developed and maintained front-end functionality of websites with HTML, CSS, and Vanilla JavaScript.',
      'Ensured strict cross-browser compatibility and responsive UI fidelity matching design specifications.',
    ],
    technologies: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Responsive Web Design'],
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'theme-park-iot',
    title: 'Theme Park, IoT Access & POS',
    subtitle: 'Theme Park Management, IoT Access Control & POS Ecosystem',
    category: 'iot',
    company: 'Techera Solutions',
    period: '04/2026 - Present',
    featured: true,
    previewImage: 'career/techera-engineering.svg',
    caseSummary: {
      problem: 'Keep ticket and POS inventory consistent while physical gates continue operating during central network drops.',
      action: 'Directed architecture across Theme Park, IoT & POS systems with Golang services, Offline-First MQTT gateways, and Jenkins/Harbor CI/CD.',
      result: 'Delivered ACID ticket/POS transactions, offline edge validation with gRPC/MQTT/HTTP sync, and containerized multi-env stacks.',
    },
    description:
      'A distributed enterprise ticketing and access control platform designed for high-concurrency theme parks and entertainment attractions. The ecosystem integrates a central management backend, an edge IoT gateway for on-premise hardware control (turnstiles/scanners), and two modern web portals (Operations Admin and B2B/OTA Partner Portal).',
    highlights: [
      'System Design & Financial Integrity: Directed architecture across 3 integrated systems (Theme Park, IoT, POS), enforcing strict ACID guarantees and anti-fraud protections for high-volume ticket and POS transactions.',
      'Resilient Edge Operations: Engineered an Offline-First IoT Edge Gateway using MQTT and local caching, ensuring uninterrupted physical turnstile/scanner throughput during central network outages.',
      'High-Concurrency Reliability: Eliminated double-spending and inventory overselling during flash sales via Redis distributed locking, row-level locking (SELECT FOR UPDATE), and RabbitMQ asynchronous processing.',
      'Revenue Channel Expansion: Built public-facing OpenAPI/REST integration endpoints for major OTA channels (Klook, Traveloka...) and developed operational portals using React, TypeScript, and Ant Design.',
      'CI/CD & Container Registry: Built parameterized Jenkins pipelines (deploy & migrate) integrated with a private Harbor registry, automating multi-service Docker builds (api, worker), immutable image tagging (dev/stg/uat), secret placeholder checks, and disk/cache cleanup. Configured Nginx path-based reverse proxy (multi-env routing, SSE/WebSocket, MinIO streaming, security headers) and RabbitMQ quorum queues with 3-tier TTL retry queues & DLQ; managed gRPC + MQTT + HTTP sync and auto-migrations on the Edge Gateway.',
      'Containerization & Multi-Env Ops: Optimized multi-stage Docker (Alpine, non-root, health checks) and Docker Compose stacks across isolated DEV / STG / UAT / Edge PROD Linux VMs running PostgreSQL 17, Redis, RabbitMQ, MinIO, and EMQX MQTT.',
    ],
    technologies: ['Golang', 'PostgreSQL', 'Redis', 'RabbitMQ', 'MQTT', 'React', 'TypeScript', 'Docker', 'Ant Design', 'Jenkins', 'Harbor', 'Nginx', 'MinIO', 'gRPC', 'EMQX'],
  },
  {
    id: 'marina-bay-sands',
    title: 'Marina Bay Sands Ticketing',
    subtitle: 'Hospitality & Ticketing Platform',
    category: 'frontend',
    company: 'Vertis Digital Singapore',
    period: 'Freelance / Contract',
    featured: true,
    previewImage: 'career/enterprise-engineering.svg',
    caseSummary: {
      problem: 'Connect attraction discovery, shopping carts, and payment across desktop and mobile.',
      action: 'Engineered React / Next.js SSR/SSG ticketing and PWA flows with Redux state, Firebase, and payment integrations.',
      result: 'Delivered responsive purchasing interfaces and integrated payment workflows.',
    },
    description:
      'Developed ticket sales website and park introduction pages for Marina Bay Sands in Singapore, built for high performance, mobile responsiveness, and seamless transaction flows.',
    highlights: [
      'Engineered a high-traffic ticketing platform and cross-platform PWA using Next.js, React, Redux, and React Native Web, applying SSR/SSG to maximize organic SEO visibility and checkout responsiveness.',
      'Designed resilient client-side state flows for cart, filtering, and payment gateway integrations alongside Firebase authentication and cloud hosting.',
    ],
    technologies: ['React', 'Next.js', 'Redux', 'React Native Web (PWA)', 'Firebase', 'REST APIs'],
  },
  {
    id: 'techcombank-portal',
    title: 'Techcombank Banking Portal',
    subtitle: 'Official Banking Information & Digital Assets Platform',
    category: 'enterprise',
    company: 'Techcombank',
    domain: 'https://techcombank.com/',
    period: 'Contract',
    featured: true,
    previewImage: 'career/sutrix-engineering.svg',
    caseSummary: {
      problem: 'Help content authors maintain consistent, accessible banking pages in an enterprise CMS.',
      action: 'Developed modular drag-and-drop AEM authoring components with Vanilla JS and enforced SEO and accessibility.',
      result: 'Delivered reusable banking components and centralized governance for digital content.',
    },
    description:
      'A banking information website with reusable Adobe Experience Manager components, centralized digital assets, and content-authoring workflows.',
    highlights: [
      'Developed modular drag-and-drop authoring components in Adobe Experience Manager (AEM) with Vanilla JavaScript, empowering non-technical content teams to launch dynamic banking campaigns faster.',
      'Enforced centralized asset governance, Content Fragments, technical SEO, and accessibility compliance across enterprise banking pages.',
    ],
    technologies: ['Adobe Experience Manager (AEM)', 'Vanilla JS', 'Technical SEO', 'Content Fragments', 'A11y'],
  },
  {
    id: 'oness-fmcg',
    title: 'One Solution (ONESS) - Tân Hiệp Phát',
    subtitle: 'FMCG Business Operations Web-Based Platform',
    category: 'enterprise',
    company: 'NashTech VN',
    period: 'Enterprise Project',
    featured: false,
    caseSummary: {
      problem: 'Support FMCG business operations for Tân Hiệp Phát through a web-based platform.',
      action: 'Built Angular and .NET Blazor/Razor Pages interfaces, reusable components, RxJS state, and .NET API integrations.',
      result: 'Delivered frontend modules and synchronized views for FMCG operational workflows.',
    },
    description:
      'Developed a web-based platform supporting FMCG business operations for Tân Hiệp Phát, with Angular and .NET interfaces connected to backend APIs.',
    highlights: [
      'Developed dynamic, high-performance web interfaces using Angular (v14+) and .NET Blazor/Razor Pages.',
      'Built reusable UI components and managed complex application states using RxJS and Angular Services.',
      'Integrated frontend views with .NET backend APIs to ensure real-time data synchronization for mission-critical FMCG workflows.',
    ],
    technologies: ['Angular (v14+)', '.NET Blazor', 'Razor Pages', 'RxJS', 'Angular Services', '.NET Backend APIs'],
  },
  {
    id: 'nashtech-virtual-vietnam',
    title: 'Virtual Vietnam & NashTech',
    subtitle: 'Interactive 3D/360° Corporate Web Showcase',
    category: 'frontend',
    company: 'NashTech VN',
    domain: 'https://www.nashtechglobal.com',
    relatedLinks: [{ label: 'Virtual Vietnam', url: 'https://virtualvietnam.nashtechglobal.com' }],
    period: 'NashTech VN',
    featured: true,
    previewImage: 'career/nashtech-engineering.svg',
    caseSummary: {
      problem: 'Bring a 3D / 360° showcase into the browser alongside corporate web content.',
      action: 'Developed Three.js interactions and reusable React interfaces with cross-functional teams.',
      result: 'Delivered an interactive web showcase and maintained corporate frontend modules.',
    },
    description:
      'Corporate landing pages for NashTech Global and an interactive 3D/360° virtual web experience showcasing Vietnam attractions.',
    highlights: [
      'Developed and maintained scalable front-end modules using ReactJS and Tailwind CSS, following best practices.',
      'Collaborated cross-functionally with Back-end, Product Owner, and Marketing teams to deliver features and optimize technical SEO.',
      'Improved stability and performance through debugging, refactoring, and continuous optimization.',
      'Developed an interactive 3D/360° web experience using JavaScript and Three.js for NashTech’s Virtual Vietnam.',
    ],
    technologies: ['ReactJS', 'Tailwind CSS', 'Three.js', 'JavaScript 3D/360°', 'Technical SEO'],
  },
  {
    id: 'shopify-custom-cms',
    title: 'Shopify E-Commerce with Tailor-Made Angular CMS',
    subtitle: 'Unified Storefront & Real-Time Back-Office Administration',
    category: 'enterprise',
    company: 'Freelance Client',
    period: 'Contract',
    featured: false,
    caseSummary: {
      problem: 'Connect a customized Shopify storefront with back-office operations and metadata management.',
      action: 'Customized the Liquid storefront and built an Angular / TypeScript admin dashboard with RxJS, REST APIs, and Shopify Admin API synchronization.',
      result: 'Delivered the storefront and a dedicated Angular CMS for managing metadata and synchronized commerce data.',
    },
    description:
      'Developed a customized Shopify e-commerce platform integrated with a tailor-made Angular CMS to streamline back-office operations and enhance SEO performance.',
    highlights: [
      'Shopify Development: Customized storefront using Liquid, HTML, CSS, and JS; integrated third-party apps for payments and logistics.',
      'Custom CMS (Angular): Built a dedicated admin dashboard using Angular & TypeScript to manage metadata and sync real-time data via Shopify Admin API.',
      'State Management: Utilized RxJS for efficient data handling and integrated RESTful APIs for seamless backend communication.',
    ],
    technologies: ['Shopify Liquid', 'Angular', 'TypeScript', 'RxJS', 'Shopify Admin API', 'REST APIs'],
  },
  {
    id: 'open-university-uk',
    title: 'The UK Open University & OpenLearn Portal',
    subtitle: 'Higher Education Learning Platform & Accessibility Compliance',
    category: 'frontend',
    company: 'NashTech VN',
    domain: 'https://www.open.edu/openlearn/',
    period: 'Enterprise Project',
    featured: false,
    caseSummary: {
      problem: 'Build accessible university homepage and online-learning tool interfaces while the learning platform transitions from Drupal to Moodle.',
      action: 'Built Vanilla JavaScript, jQuery, and Bootstrap modules; integrated Drupal and adapted functionality for Moodle with WCAG accessibility work.',
      result: 'Delivered homepage and learning-tool interfaces, plus frontend changes supporting the Drupal-to-Moodle transition.',
    },
    description:
      'The homepage of the UK Open University, completing the user interface and creating pages of interactive online learning tools.',
    highlights: [
      'Built and maintained front-end modules using JavaScript, jQuery, and Bootstrap.',
      'Integrate front-end with back-end systems developed on Drupal (PHP) and later migrate and adapt functionalities to Moodle (PHP) to support the transition of the learning management platform.',
      'Ensure Accessibility (A11y) compliance, creating inclusive user experiences that meet international accessibility standards (WCAG).',
    ],
    technologies: ['JavaScript', 'jQuery', 'Bootstrap', 'Drupal (PHP)', 'Moodle (PHP)', 'WCAG A11y'],
  },
  {
    id: 'socotec-platform',
    title: 'Socotec Mobile & Web Application',
    subtitle: 'Fliplet-Based Mobile Application & Web Frontend',
    category: 'enterprise',
    company: 'NashTech VN',
    domain: 'https://www.socotec.com/',
    period: 'Client Project',
    featured: false,
    caseSummary: {
      problem: 'Keep the web frontend and Fliplet-based mobile application consistent through interface updates.',
      action: 'Built Vanilla JavaScript, jQuery, and Bootstrap 4 modules and collaborated with Umbraco, Docker, PostgreSQL, and Fliplet backend teams.',
      result: 'Delivered responsive web modules, component-usability improvements, and mobile integration updates.',
    },
    description:
      'A Fliplet-based mobile application and connected web frontend, developed in collaboration with backend teams using Umbraco CMS, Docker, and PostgreSQL.',
    highlights: [
      'Built and maintained website and front-end modules using Vanilla JavaScript, jQuery, and Bootstrap 4.',
      'Collaborated with back-end teams using technologies such as Umbraco CMS, Docker, PostgreSQL, and Fliplet engine.',
      'Implemented UI updates, enhanced component usability, and ensured seamless integration between web platform and mobile app.',
    ],
    technologies: ['Vanilla JavaScript', 'jQuery', 'Bootstrap 4', 'Umbraco CMS', 'Docker', 'PostgreSQL', 'Fliplet Engine'],
  },
  {
    id: 'aoste-food',
    title: 'Aoste - Restaurants & Food Portal',
    subtitle: 'Responsive Restaurant & Food Website',
    category: 'frontend',
    company: 'NashTech VN',
    domain: 'https://aoste.fr',
    period: 'Client Project',
    featured: false,
    caseSummary: {
      problem: 'Maintain a responsive restaurant and food website with consistent interactions across devices.',
      action: 'Built and maintained Vanilla JavaScript, jQuery, and Bootstrap 3 modules and verified, troubleshot, and fixed frontend bugs.',
      result: 'Maintained responsive food-brand pages and resolved interface issues to support stable website operation.',
    },
    description:
      'A restaurant and food website for Aoste, with responsive frontend modules, ongoing maintenance, and interface bug fixes.',
    highlights: [
      'Built and maintained website and front-end modules using Vanilla JavaScript, jQuery, and Bootstrap 3.',
      'Ensured full responsive design and smooth user experience across mobile and desktop devices.',
      'Verified, troubleshot, and fixed bugs to support stable website performance.',
    ],
    technologies: ['Vanilla JavaScript', 'jQuery', 'Bootstrap 3', 'Responsive Design'],
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    degree: 'BACHELOR OF COMPUTER SCIENCE',
    institution: 'Open University',
    details: [
      'Core focus on Database Architecture & Query Optimization',
      'Network Programming & Distributed Protocols',
      'Object-Oriented Programming (OOP) & Clean Architecture Patterns',
    ],
  },
  {
    degree: 'FRONT END PROGRAMMING CERTIFICATE',
    institution: 'Ho Chi Minh City University of Science (HCMUS)',
    details: [
      'Comprehensive curriculum in modern Front-End Web Standards',
      'Advanced JavaScript, DOM Manipulation, and Responsive UI Design',
      'Cross-Browser Engineering & Performance Best Practices',
    ],
    isCertificate: true,
  },
];

export const LANGUAGES = [
  {
    name: 'English',
    level: 'Professional Working Proficiency',
    details: 'Read and write technical references, RFCs, and API documentation with ease. Listen, speak, and collaborate effectively during cross-border customer meetings, sprint planning, and client calls.',
  },
  {
    name: 'Vietnamese',
    level: 'Native Speaker',
    details: 'Native fluency.',
  },
];
