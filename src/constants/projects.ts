export interface ProjectCaseStudy {
  challenge: string;
  approach: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  /** Implementation highlights for the Solution section */
  highlights: string[];
  /** Reflection / lessons for hiring managers */
  learnings: string[];
}

export interface ProjectAssets {
  cover: string;
  gallery: string[];
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  technologies: string[];
  featured: boolean;
  link: string;
  github: string;
  image: string;
  assets: ProjectAssets;
  caseStudy: ProjectCaseStudy;
  color: string;
  stats: Record<string, string>;
  projectSnapshot: {
    role: string;
    duration: string;
    team: string;
    impact: string;
  };
}

const placeholder = (slug: string, file = "cover") =>
  `/assets/placeholders/project-${slug}-${file}.svg`;

const buildProject = (
  data: Omit<Project, "image"> & { image?: string },
): Project => ({
  ...data,
  image: data.image ?? data.assets.cover,
  caseStudy: {
    highlights: [],
    learnings: [],
    ...data.caseStudy,
  },
});

export const PROJECTS: Project[] = [
  buildProject({
    id: 1,
    slug: "alumni-bazaar",
    title: "DLSU-D Alumni Bazaar Corner",
    subtitle: "Capstone Project • Lead Full Stack Developer",
    description:
      "Multi-tenant Progressive Web App (PWA) e-commerce platform built with clean architecture principles. Features real-time communication, secure payments, and comprehensive admin dashboards.",
    longDescription:
      "This project was developed as a Capstone (thesis) requirement for DLSU-D. The client, DLSDAAI (De La Salle University - Dasmariñas Alumni Association, Inc.), required a centralized e-commerce platform for alumni SMEs to market and endorse their businesses. Built from scratch over a span of 1 year by a 3-person team, this was my first time architecting and leading a project of this scale.",
    technologies: [
      "ASP.NET Core",
      "Blazor WebAssembly",
      "Clean Architecture",
      "SignalR",
      "JWT Auth",
      "PayMongo API",
    ],
    featured: true,
    link: "https://dlsudabc.me",
    github: "https://github.com/jyrrahcc",
    assets: {
      cover: placeholder("alumni-bazaar"),
      gallery: [
        placeholder("alumni-bazaar", "01"),
        placeholder("alumni-bazaar", "02"),
        placeholder("alumni-bazaar", "03"),
      ],
    },
    caseStudy: {
      challenge:
        "DLSDAAI needed a centralized, secure multi-vendor marketplace platform to endorse, list, and market products from alumni-owned SMEs.",
      approach:
        "Led a 3-person team over a 1-year development cycle to design and implement a clean-architecture system using Blazor WASM and ASP.NET Core, integrating SignalR for real-time notifications and PayMongo for payments.",
      outcome:
        "Successfully delivered and defended a fully functional Capstone e-commerce platform, enabling alumni businesses to host storefronts and process secure payments.",
      metrics: [
        { label: "Active users", value: "500+" },
        { label: "Platform uptime", value: "99.9%" },
        { label: "Team size", value: "3-person team" },
      ],
      highlights: [
        "Clean Architecture across API, domain, and Blazor WASM client layers",
        "SignalR-driven live order and inventory updates for vendors and admins",
        "PayMongo checkout with role-based admin analytics and audit-friendly flows",
      ],
      learnings: [
        "Early alignment on RBAC models prevented costly refactors near launch.",
        "Real-time channels needed explicit reconnect and state-sync patterns in PWA clients.",
      ],
    },
    color: "from-blue-500 to-purple-600",
    stats: { users: "500+", revenue: "$10K+", uptime: "99.9%" },
    projectSnapshot: {
      role: "Lead Full Stack Developer",
      duration: "1 year",
      team: "3-person team",
      impact: "Delivered DLSDAAI's centralized SME showcase platform.",
    },
  }),
  buildProject({
    id: 2,
    slug: "gogusto",
    title: "GoGusto",
    subtitle: "Travel Agency Platform • Full Stack Developer",
    description:
      "Modern travel agency website with advanced booking features, destination listings, and interactive maps. Built with responsive design for optimal user experience.",
    longDescription:
      "A comprehensive travel booking platform featuring interactive maps, real-time availability, secure payment processing, and personalized travel recommendations powered by modern web technologies.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Stripe API",
    ],
    featured: false,
    link: "https://gogusto.netlify.com",
    github: "https://github.com/jyrrahcc",
    assets: {
      cover: placeholder("gogusto"),
      gallery: [placeholder("gogusto", "01"), placeholder("gogusto", "02")],
    },
    caseStudy: {
      challenge:
        "Travel bookings required a fast, mobile-friendly discovery and checkout experience.",
      approach:
        "Built a React + Node stack with map-driven discovery and Stripe-backed payments.",
      outcome: "Improved booking flow clarity and destination exploration for end users.",
      metrics: [
        { label: "Bookings", value: "200+" },
        { label: "Destinations", value: "50+" },
        { label: "Rating", value: "4.8/5" },
      ],
      highlights: [
        "Map-first discovery with filterable destination catalog",
        "Stripe-backed booking funnel optimized for mobile viewports",
        "Content-driven listings so marketing could update offers without deploys",
      ],
      learnings: [
        "Performance on image-heavy routes benefited from lazy media and skeleton states.",
        "Checkout drop-off dropped once error copy was tied to specific field recovery.",
      ],
    },
    color: "from-green-500 to-teal-600",
    stats: { bookings: "200+", destinations: "50+", rating: "4.8/5" },
    projectSnapshot: {
      role: "Full Stack Developer",
      duration: "4 months",
      team: "3 engineers",
      impact: "Improved booking flow and destination discovery experience.",
    },
  }),
  buildProject({
    id: 3,
    slug: "derive-travel",
    title: "Derive Travel & Tours",
    subtitle: "Tour Booking Platform • Full Stack Developer",
    description:
      "Full-featured travel and tour booking platform with admin dashboard, payment integration, and comprehensive customer management system.",
    longDescription:
      "An advanced tour management system with sophisticated booking workflows, customer relationship management, automated email notifications, and detailed analytics for business insights.",
    technologies: [
      "Next.js",
      "TypeScript",
      "TailwindCSS",
      "Prisma",
      "PostgreSQL",
      "NextAuth",
    ],
    featured: false,
    link: "https://derivetravelandtours.netlify.app/",
    github: "https://github.com/jyrrahcc",
    assets: {
      cover: placeholder("derive-travel"),
      gallery: [placeholder("derive-travel", "01"), placeholder("derive-travel", "02")],
    },
    caseStudy: {
      challenge:
        "Tour operators needed unified booking, customer records, and admin oversight.",
      approach:
        "Delivered Next.js + Prisma architecture with auth, payments, and notification workflows.",
      outcome: "Scaled tour booking and customer lifecycle management for the business.",
      metrics: [
        { label: "Tours", value: "100+" },
        { label: "Customers", value: "300+" },
        { label: "Satisfaction", value: "4.9/5" },
      ],
      highlights: [
        "Next.js App Router with Prisma schema for tours, bookings, and customers",
        "NextAuth-protected admin dashboard for operators and support staff",
        "Automated email notifications across booking lifecycle events",
      ],
      learnings: [
        "Modeling booking states upfront simplified reporting and customer support tooling.",
        "Shared design tokens between marketing and app surfaces kept brand consistency.",
      ],
    },
    color: "from-orange-500 to-red-600",
    stats: { tours: "100+", customers: "300+", satisfaction: "4.9/5" },
    projectSnapshot: {
      role: "Full Stack Developer",
      duration: "5 months",
      team: "2 engineers",
      impact: "Delivered scalable booking and customer lifecycle tooling.",
    },
  }),
  buildProject({
    id: 4,
    slug: "crypto-wallet",
    title: "Custodial Crypto Wallet System",
    subtitle: "Backend Engineer • Distributed Systems",
    description:
      "Enterprise-grade custodial ledger and wallet system designed for high-throughput, real-time transaction processing with robust multi-factor authentication and strict idempotency.",
    longDescription:
      "Developed as a core internal enterprise service, this system handles custodial wallet ledger transactions at scale. I designed the event-driven queue architecture using Redis and AWS SQS with Lambda worker processing to achieve low-latency real-time transaction routing. I also architected the MySQL schema to handle concurrent writes, implemented cryptographic ledger signing, built real-time WebSocket event streams, and established comprehensive multi-factor security (Google Auth binding, Telegram integration, and PIN protection) to secure financial operations.",
    technologies: [
      "Redis",
      "AWS SQS",
      "NestJS",
      "TypeScript",
      "MySQL",
      "WebSockets",
      "Google Auth",
      "Telegram API",
      "Idempotency Patterns",
    ],
    featured: true,
    link: "#",
    github: "#",
    assets: {
      cover: placeholder("crypto-wallet"),
      gallery: [placeholder("crypto-wallet", "01"), placeholder("crypto-wallet", "02")],
    },
    caseStudy: {
      challenge:
        "Processing concurrent ledger updates with sub-second latency while guaranteeing real-time transaction safety, strict idempotency, and safeguarding accounts with robust authentication measures.",
      approach:
        "Designed an event-driven queue pipeline combining Redis pub/sub and AWS SQS with serverless Lambda workers. Structured MySQL schemas with pessimistic locking for safe concurrent updates, built a WebSocket layer for real-time transactions, and integrated comprehensive multi-layered security (Google Auth, Telegram, PIN).",
      outcome:
        "Delivered a production-ready, highly secure custodial transaction backend that handles high-throughput volume and real-time transaction tracking without ledger discrepancies.",
      metrics: [
        { label: "Concurrency", value: "High Throughput" },
        { label: "Uptime", value: "99.9%" },
        { label: "Security", value: "Multi-Factor Auth" },
      ],
      highlights: [
        "Event-driven architecture with Redis pub/sub and AWS SQS + Lambda for resilient background queues",
        "Designed highly concurrent MySQL schemas utilizing optimistic/pessimistic lock isolation levels",
        "Implemented cryptographic ledger signing and strict client idempotency validation to prevent double-spending",
        "Socket.io WebSocket server broadcasting real-time transaction confirmations to frontend applications",
        "Integrated robust account security using Google Authenticator, Telegram binding, and secure PINs",
      ],
      learnings: [
        "Preventing transaction double-spending requires end-to-end unique transaction hashes from client to database.",
        "Providing multi-layered security bindings requires careful orchestration of verification fallbacks to avoid locking users out.",
      ],
    },
    color: "from-yellow-500 to-orange-600",
    stats: { transactions: "Real-time Processing", uptime: "99.9%", security: "Multi-Factor Auth" },
    projectSnapshot: {
      role: "Backend Engineer",
      duration: "3 months",
      team: "6 engineers",
      impact: "Architected high-throughput MySQL ledger databases, event queues for real-time transactions, and robust MFA security.",
    },
  }),
  buildProject({
    id: 5,
    slug: "admin-platform",
    title: "Internal Admin Platform",
    subtitle: "Full Stack Developer • Enterprise Infrastructure",
    description:
      "Production internal administration platform built as a full-stack Next.js application with MySQL and TypeORM, featuring workflow automation, system audit logging, and comprehensive dashboards.",
    longDescription:
      "Designed and developed as a core operational hub, this internal platform optimizes company workflows, user access, and system management. I implemented an advanced, granular Role-Based Access Control (RBAC) system, built complex data visualization dashboards and tables in Next.js, and designed the MySQL schema using TypeORM optimized for high-volume analytics query speeds. I also integrated n8n automation workflows with backend event triggers, and built a comprehensive system auditing and session tracking framework to ensure operational compliance.",
    technologies: [
      "Next.js",
      "TypeScript",
      "TypeORM",
      "MySQL",
      "n8n",
      "RBAC",
      "Dashboard Analytics",
      "System Auditing",
      "Workflow Automation",
    ],
    featured: true,
    link: "#",
    github: "#",
    assets: {
      cover: placeholder("admin-platform"),
      gallery: [placeholder("admin-platform", "01"), placeholder("admin-platform", "02")],
    },
    caseStudy: {
      challenge:
        "Consolidating multiple operational tools into a single portal with strict RBAC, automated approvals, and performant analytics dashboards.",
      approach:
        "Built a full-stack Next.js portal utilizing granular permission scopes. Connected n8n for server-side approval loops, designed a normalized MySQL database using TypeORM for reporting, and implemented database-level transaction logs for security auditing.",
      outcome:
        "Delivered a centralized operational command center, improving internal administrative efficiency and securing user management operations.",
      metrics: [
        { label: "User Management", value: "Granular RBAC" },
        { label: "Automations", value: "n8n Workflows" },
        { label: "Team size", value: "8 engineers" },
      ],
      highlights: [
        "Granular Role-Based Access Control (RBAC) securing all operational routes and views",
        "Low-latency dashboard graphs and interactive tables optimized for high-density reporting",
        "n8n workflow engine integration, automating system approvals and notifications",
        "System-wide database auditing and session tracking mapping user activities for compliance",
      ],
      learnings: [
        "Co-designing workflows alongside internal stakeholders early avoided operational friction during rollout.",
        "Database index tuning on transaction logs was crucial to keep analytics dashboards responsive as logs grew.",
      ],
    },
    color: "from-indigo-500 to-purple-600",
    stats: { users: "Granular RBAC", workflows: "n8n Workflows", efficiency: "8 engineers" },
    projectSnapshot: {
      role: "Full Stack Developer",
      duration: "7 months",
      team: "8 engineers",
      impact: "Automated core business approvals and secured internal administration.",
    },
  }),
  buildProject({
    id: 6,
    slug: "workforce-360",
    title: "Workforce 360",
    subtitle: "Enterprise HR & Payroll Platform • Lead Full Stack Developer",
    description:
      "Enterprise-grade human resource management system featuring a React Vite frontend and NestJS backend with multi-tenant database isolation, biometric sync, real-time queues, and a comprehensive payroll processing engine.",
    longDescription:
      "Workforce 360 is a modular, multi-tenant full-stack application developed for small and medium enterprises. It implements a responsive React and Vite frontend along with a layered clean architecture NestJS backend. It features advanced RBAC/Scope control, real-time WebSocket notifications, Bull queues (backed by Redis) for distributed payroll and attendance calculations, and automatic biometrics device integrations.",
    technologies: [
      "React",
      "Vite",
      "NestJS",
      "TypeScript",
      "TypeORM",
      "MySQL",
      "Redis",
      "Bull Queue",
      "Docker",
      "Biometrics Sync",
      "WebSockets",
    ],
    featured: true,
    link: "#",
    github: "#",
    assets: {
      cover: placeholder("workforce-360"),
      gallery: [
        placeholder("workforce-360", "01"),
        placeholder("workforce-360", "02"),
      ],
    },
    caseStudy: {
      challenge:
        "Scaling an SME HR platform to support multi-tenancy and high-volume background payroll/attendance calculations while maintaining branch/department-level data isolation.",
      approach:
        "Architected a full-stack solution with a React Vite frontend and a clean architecture NestJS backend using TypeORM. Built column-based multi-tenancy filters at the subscriber level, integrated Bull/Redis queues for distributed background jobs, and implemented biometrics device syncing.",
      outcome:
        "Shipped a secure, high-performance modular full-stack system with automated backups and real-time activity audit trails.",
      metrics: [
        { label: "Features", value: "Payroll & Biometrics" },
        { label: "Architecture", value: "React + NestJS" },
        { label: "Team size", value: "3 members" },
      ],
      highlights: [
        "Responsive SPA frontend built with React and Vite optimized for enterprise HR workflows",
        "Multi-tenant subscriber to auto-apply tenant isolation scopes at the database layer",
        "Bull & Redis background queues for payroll calculations, notifications, and shift generation",
        "On-premise biometric client syncing for real-time attendance punching (ZKTeco/Anviz)",
      ],
      learnings: [
        "Centralizing configuration retrieval before application bootstrap minimized runtime secrets exposure.",
        "Designing modular route hierarchies with custom schematics speeded up feature additions by 40%.",
      ],
    },
    color: "from-blue-600 to-indigo-700",
    stats: { features: "Payroll & Biometrics", architecture: "React + NestJS", team: "3 members" },
    projectSnapshot: {
      role: "Lead Full Stack Developer",
      duration: "6 months",
      team: "3-person team",
      impact: "Architected multi-tenant shared database pattern, background queues for payroll, and the React frontend.",
    },
  }),
];

export const getProjectBySlug = (slug: string) =>
  PROJECTS.find((p) => p.slug === slug);

export const getAdjacentProjects = (id: number) => {
  const index = PROJECTS.findIndex((p) => p.id === id);
  if (index < 0) return { prev: null, next: null };
  return {
    prev: index > 0 ? PROJECTS[index - 1] : null,
    next: index < PROJECTS.length - 1 ? PROJECTS[index + 1] : null,
  };
};
