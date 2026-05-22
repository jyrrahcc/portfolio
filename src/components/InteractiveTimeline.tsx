import { useState, memo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, MapPin, Calendar, ChevronDown, Award, TrendingUp, Code, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import ScrollReveal from './ScrollReveal';
import OptimizedImage from './OptimizedImage';
import ChapterHeader from './ChapterHeader';
import { useMotionSystem } from '@/contexts/MotionSystemContext';

const experiences = [
  {
    id: 1,
    title: 'Junior Full Stack Developer',
    company: 'Dowinn Group',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80',
    location: 'Diosdado Macapagal Blvd, Parañaque',
    period: 'June 2025 - March 2026',
    duration: '10 months',
    type: 'Full-time',
    color: 'from-blue-500 to-cyan-500',
    achievements: [
      {
        icon: Code,
        text: 'Developed enterprise HR Management System',
        impact: 'Full-stack development using React, Vite, and NestJS'
      },
      {
        icon: TrendingUp,
        text: 'Backend contributor to custodial crypto wallet system',
        impact: 'Real-time transactions with Redis, AWS SQS/Lambda, WaaS APIs'
      },
      {
        icon: Award,
        text: 'Designed and developed production internal admin platform',
        impact: 'Dashboard analytics, task tracking, RBAC, workflow automation'
      },
      {
        icon: Users,
        text: 'Delivered reliable and secure financial workflows',
        impact: 'Production-grade systems handling critical operations'
      }
    ],
    highlights: [
      "Developed enterprise HR Management System as a full-stack developer using React, Vite, and NestJS",
      "Backend contributor to custodial crypto wallet system implementing real-time wallet transactions using Redis, AWS SQS/Lambda, and third-party WaaS provider APIs",
      "Designed and developed production internal admin platform for company operations, workflow management, and system administration",
      "Implemented comprehensive features including dashboard analytics, task tracking, role-based & permission access control, and workflow automation using n8n"
    ],
    technologies: ['React', 'Vite', 'NestJS', 'TypeScript', 'Redis', 'AWS SQS', 'AWS Lambda', 'PostgreSQL', 'n8n', 'RBAC', 'Workflow Automation'],
    skills: [
      { name: 'Full Stack Development', growth: 93 },
      { name: 'System Architecture', growth: 91 },
      { name: 'Cloud Infrastructure', growth: 90 },
      { name: 'Workflow Automation', growth: 90 }
    ]
  },
  {
    id: 2,
    title: 'Full Stack Developer Intern',
    company: 'Dowinn Group',
    logo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&q=80',
    location: 'Diosdado Macapagal Blvd, Parañaque',
    period: 'January 2025 - May 2025',
    duration: '5 months',
    type: 'Internship',
    color: 'from-green-500 to-emerald-500',
    achievements: [
      {
        icon: Award,
        text: 'Recognized for technical leadership and initiative',
        impact: 'Consistently praised by IT Manager'
      },
      {
        icon: TrendingUp,
        text: 'Reduced backend setup time by 60%',
        impact: 'Created custom NestJS CLI schematics'
      },
      {
        icon: Code,
        text: 'Architected enterprise HR Management System',
        impact: 'Led design and development from ground up'
      },
      {
        icon: Users,
        text: 'Delivered production-ready API documentation',
        impact: 'Full Swagger/OpenAPI and Scalar docs'
      }
    ],
    highlights: [
      "Completed intensive full stack training: Node.js, Express, Deno, Spring Boot, NestJS, TypeScript OOP, React, Next.js",
      "Developed advanced auth mechanisms: JWT, Google OAuth, Dynamic RBAC",
      "Implemented key modules: Account Management, Employee Structure, Document Management",
      "Participated in sprint meetings with senior developers"
    ],
    technologies: ['NestJS', 'TypeScript', 'React', 'Next.js', 'PostgreSQL', 'JWT', 'OAuth', 'Swagger', 'Clean Architecture'],
    skills: [
      { name: 'Backend Development', growth: 90 },
      { name: 'System Architecture', growth: 91 },
      { name: 'API Documentation', growth: 90 },
      { name: 'Team Collaboration', growth: 90 }
    ]
  },
  {
    id: 3,
    title: 'BS Information Technology',
    company: 'De La Salle University - Dasmariñas',
    logo: 'https://images.unsplash.com/photo-1562774053-701939374585?w=100&q=80',
    location: 'Dasmariñas, Cavite',
    period: '',
    duration: '4 years',
    type: 'Education',
    color: 'from-purple-500 to-pink-500',
    achievements: [
      {
        icon: Award,
        text: 'Graduated Summa Cum Laude',
        impact: 'With honors and consistent academic performance'
      },
      {
        icon: Award,
        text: 'Dean\'s Lister - All Terms',
        impact: 'Consistent academic excellence'
      },
      {
        icon: Code,
        text: 'Developed comprehensive enterprise-level capstone project with advanced features and functionality',
        impact: 'Production-ready system'
      },
      {
        icon: TrendingUp,
        text: 'Led multiple academic projects',
        impact: '15+ successful project deliveries'
      }
    ],
    highlights: [
      "Graduated Summa Cum Laude",
      "Dean's Lister for all 8 academic terms",
      "Developed capstone project with advanced features and functionality",
      "Mentored junior students in web development"
    ],
    technologies: ['ASP.NET Core', 'Blazor', 'C#', 'JavaScript', 'React', 'Python', 'Java', 'MySQL', 'MongoDB'],
    skills: [
      { name: 'Full Stack Development', growth: 95 },
      { name: 'Clean Architecture', growth: 93 },
      { name: 'Project Management', growth: 92 },
      { name: 'Problem Solving', growth: 94 }
    ]
  }
];

interface TimelineItemProps {
  experience: typeof experiences[0];
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}

const TimelineItem = ({ experience, index, isExpanded, onToggle }: TimelineItemProps) => {
  return (
    <ScrollReveal delay={index * 200}>
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent/50 to-purple-500/50 transform -translate-x-1/2" />
        
        {/* Timeline dot */}
        <div className="absolute left-0 md:left-1/2 top-8 transform -translate-x-1/2 z-10">
          <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${experience.color} shadow-lg`}>
            <div className="w-full h-full rounded-full animate-ping bg-gradient-to-r from-accent/50 to-purple-500/50" />
          </div>
        </div>

        {/* Content */}
        <div className={cn(
          "ml-8 md:ml-0 mb-16",
          index % 2 === 0 ? "md:pr-[52%]" : "md:pl-[52%]"
        )}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-premium rounded-2xl overflow-hidden hover:shadow-colored transition-all duration-500"
          >
            {/* Header */}
            <div className={`bg-gradient-to-r ${experience.color} p-6 text-white`}>
              <div className="flex items-start gap-4">
                <OptimizedImage
                  src={experience.logo}
                  alt={experience.company}
                  className="w-16 h-16 rounded-xl object-cover ring-2 ring-white/50 shadow-lg"
                  width={64}
                  height={64}
                />
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold">
                      {experience.type}
                    </span>
                    <span className="text-xs opacity-80">{experience.duration}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-1">{experience.title}</h3>
                  <p className="text-sm opacity-90 font-medium">{experience.company}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-2 text-xs opacity-80">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {experience.location}
                    </span>
                    {experience.period ? (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {experience.period}
                      </span>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>

            {/* Achievements Grid */}
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {experience.achievements.map((achievement, i) => {
                const Icon = achievement.icon;
                return (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <div className={`p-2 rounded-lg bg-gradient-to-r ${experience.color}`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-grow">
                      <p className="text-sm font-semibold text-foreground">{achievement.text}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{achievement.impact}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Expand/Collapse Button */}
            <button
              onClick={onToggle}
              className="w-full py-3 px-6 flex items-center justify-center gap-2 text-sm font-medium text-accent hover:bg-accent/5 transition-colors border-t border-border"
            >
              {isExpanded ? 'Show Less' : 'Show More Details'}
              <ChevronDown className={cn(
                "w-4 h-4 transition-transform",
                isExpanded && "rotate-180"
              )} />
            </button>

            {/* Expandable Content */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 border-t border-border space-y-6">
                    {/* Key Highlights */}
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-accent" />
                        Key Highlights
                      </h4>
                      <ul className="space-y-2">
                        {experience.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 flex-shrink-0" />
                            {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-3">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {experience.technologies.map((tech) => (
                          <span key={tech} className="tech-tag">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Skill Growth */}
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-3">Skills Developed</h4>
                      <div className="space-y-3">
                        {experience.skills.map((skill) => (
                          <div key={skill.name}>
                            <div className="flex justify-between text-xs mb-1">
                              <span className="text-foreground font-medium">{skill.name}</span>
                              <span className="text-accent">+{skill.growth}%</span>
                            </div>
                            <div className="h-2 bg-muted rounded-full overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${skill.growth}%` }}
                                transition={{ duration: 1, delay: 0.2 }}
                                className={`h-full bg-gradient-to-r ${experience.color}`}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </ScrollReveal>
  );
};

const InteractiveTimeline = memo(() => {
  const [expandedItems, setExpandedItems] = useState<number[]>([]);
  const { motionProfile } = useMotionSystem();

  const toggleExpanded = useCallback((id: number) => {
    setExpandedItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  }, []);

  return (
    <section id="experience" className="section-padding relative overflow-hidden bg-muted/30 section-divider">
      {/* Background Effects */}
      <div className="absolute inset-0 gradient-mesh-bg opacity-20" />
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl floating" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl floating" style={{ animationDelay: '2s' }} />

      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <ChapterHeader
            chapterId="experience"
            title="Professional Journey"
            subtitle="A timeline of experiences, achievements, and continuous growth"
          />
        </ScrollReveal>

        {/* Timeline */}
        <div className="max-w-6xl mx-auto relative">
          {experiences.map((experience, index) => (
            <TimelineItem
              key={experience.id}
              experience={experience}
              index={index}
              isExpanded={expandedItems.includes(experience.id)}
              onToggle={() => toggleExpanded(experience.id)}
            />
          ))}

          {/* End Marker */}
          <div className="absolute left-0 md:left-1/2 bottom-0 transform -translate-x-1/2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-r from-accent to-purple-500 shadow-glow flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-white" />
            </div>
          </div>
        </div>
        {motionProfile.features.enableAmbientEffects && (
          <p className="text-center text-sm text-muted-foreground mt-8">
            Each timeline chapter highlights ownership, impact, and delivery scope.
          </p>
        )}
      </div>
    </section>
  );
});

InteractiveTimeline.displayName = 'InteractiveTimeline';

export default InteractiveTimeline;
