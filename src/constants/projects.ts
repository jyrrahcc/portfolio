export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  technologies: string[];
  featured: boolean;
  link: string;
  github: string;
  image: string;
  color: string;
  stats: Record<string, string>;
  projectSnapshot: {
    role: string;
    duration: string;
    team: string;
    impact: string;
  };
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'DLSU-D Alumni Bazaar Corner',
    subtitle: 'Capstone Project • Lead Full Stack Developer',
    description: 'Multi-tenant Progressive Web App (PWA) e-commerce platform built with clean architecture principles. Features real-time communication, secure payments, and comprehensive admin dashboards.',
    longDescription: 'This enterprise-grade platform serves the DLSU-D Alumni Association with advanced features including JWT authentication, Google OAuth 2.0, Role-Based Access Control, SignalR real-time updates, PayMongo API integration, and comprehensive analytics dashboards.',
    technologies: ['ASP.NET Core', 'Blazor WebAssembly', 'Clean Architecture', 'SignalR', 'JWT Auth', 'PayMongo API'],
    featured: true,
    link: 'https://dlsudabc.me',
    github: 'https://github.com/jyrrahcc',
    image: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80',
    color: 'from-blue-500 to-purple-600',
    stats: { users: '500+', revenue: '$10K+', uptime: '99.9%' },
    projectSnapshot: {
      role: 'Lead Full Stack Developer',
      duration: '8 months',
      team: '4 engineers',
      impact: 'Enabled alumni storefront launch with secure payments.',
    }
  },
  {
    id: 2,
    title: 'GoGusto',
    subtitle: 'Travel Agency Platform • Full Stack Developer',
    description: 'Modern travel agency website with advanced booking features, destination listings, and interactive maps. Built with responsive design for optimal user experience.',
    longDescription: 'A comprehensive travel booking platform featuring interactive maps, real-time availability, secure payment processing, and personalized travel recommendations powered by modern web technologies.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'Stripe API'],
    featured: false,
    link: 'https://gogusto.netlify.com',
    github: 'https://github.com/jyrrahcc',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
    color: 'from-green-500 to-teal-600',
    stats: { bookings: '200+', destinations: '50+', rating: '4.8/5' },
    projectSnapshot: {
      role: 'Full Stack Developer',
      duration: '4 months',
      team: '3 engineers',
      impact: 'Improved booking flow and destination discovery experience.',
    }
  },
  {
    id: 3,
    title: 'Derive Travel & Tours',
    subtitle: 'Tour Booking Platform • Full Stack Developer',
    description: 'Full-featured travel and tour booking platform with admin dashboard, payment integration, and comprehensive customer management system.',
    longDescription: 'An advanced tour management system with sophisticated booking workflows, customer relationship management, automated email notifications, and detailed analytics for business insights.',
    technologies: ['Next.js', 'TypeScript', 'TailwindCSS', 'Prisma', 'PostgreSQL', 'NextAuth'],
    featured: false,
    link: 'https://derivetravelandtours.netlify.app/',
    github: 'https://github.com/jyrrahcc',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&q=80',
    color: 'from-orange-500 to-red-600',
    stats: { tours: '100+', customers: '300+', satisfaction: '4.9/5' },
    projectSnapshot: {
      role: 'Full Stack Developer',
      duration: '5 months',
      team: '2 engineers',
      impact: 'Delivered scalable booking and customer lifecycle tooling.',
    }
  },
  {
    id: 4,
    title: 'Custodial Crypto Wallet System',
    subtitle: 'Backend Contributor • Financial Technology',
    description: 'Enterprise-grade custodial crypto wallet system with real-time transaction processing, ensuring reliable and secure financial workflows for high-volume operations.',
    longDescription: 'Backend contributor to a production custodial crypto wallet system implementing real-time wallet transactions using Redis for caching and pub/sub messaging, AWS SQS for reliable message queuing, AWS Lambda for serverless processing, and third-party WaaS (Wallet as a Service) provider APIs. The system ensures reliable and secure financial workflows with high availability and fault tolerance.',
    technologies: ['Redis', 'AWS SQS', 'AWS Lambda', 'Node.js', 'TypeScript', 'PostgreSQL', 'REST APIs', 'WebSocket', 'Financial APIs'],
    featured: true,
    link: '#',
    github: '#',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=800&q=80',
    color: 'from-yellow-500 to-orange-600',
    stats: { transactions: '10K+', uptime: '99.9%', security: 'Enterprise' },
    projectSnapshot: {
      role: 'Backend Contributor',
      duration: '6 months',
      team: '6 engineers',
      impact: 'Shipped reliable transaction pipelines for high-volume wallet flows.',
    }
  },
  {
    id: 5,
    title: 'Internal Admin Platform',
    subtitle: 'Full Stack Developer • Enterprise Solution',
    description: 'Production internal admin platform for company operations, workflow management, and system administration with comprehensive analytics and automation capabilities.',
    longDescription: 'Designed and developed a production internal admin platform used for company operations, workflow management, and system administration. The platform includes dashboard analytics for real-time business insights, comprehensive task tracking and management, role-based & permission access control (RBAC) for secure operations, and workflow automation using n8n for streamlined business processes.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'n8n', 'RBAC', 'Dashboard Analytics', 'Workflow Automation', 'Task Management'],
    featured: true,
    link: '#',
    github: '#',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
    color: 'from-indigo-500 to-purple-600',
    stats: { users: '50+', workflows: '20+', efficiency: '+40%' },
    projectSnapshot: {
      role: 'Full Stack Developer',
      duration: '7 months',
      team: '5 engineers',
      impact: 'Automated internal workflows and improved ops efficiency by 40%.',
    }
  }
];
