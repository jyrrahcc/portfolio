import { useState, useRef, useEffect, memo, useCallback } from 'react';
import { cn } from '@/lib/utils';
import ScrollReveal from './ScrollReveal';
import SkillNetwork from './SkillNetwork';
import { Code2, Database, Globe, Server, Wrench, Brain, Network } from 'lucide-react';
import ChapterHeader from './ChapterHeader';
import { useMotionSystem } from '@/contexts/MotionSystemContext';
import { useMediaQuery } from '@/hooks/useMediaQuery';
import { usePortfolioReady } from '@/hooks/usePortfolioReady';
import { SCROLL_HANDOFF } from '@/constants/scroll-handoff';

const skillCategories = [
  {
    id: 'languages',
    name: 'Languages',
    icon: Code2,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'HTML', level: 96, experience: '4+ years' },
      { name: 'CSS', level: 97, experience: '4+ years' },
      { name: 'C#', level: 93, experience: '2+ years' },
      { name: 'JavaScript', level: 94, experience: '3+ years' },
      { name: 'TypeScript', level: 92, experience: '2+ years' }
    ]
  },
  {
    id: 'frameworks',
    name: 'Frameworks & Libraries',
    icon: Globe,
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'ASP.NET Core', level: 91, experience: '2+ years' },
      { name: 'React', level: 95, experience: '2+ years' },
      { name: 'Node.js', level: 93, experience: '2+ years' },
      { name: 'Tailwind CSS', level: 96, experience: '2+ years' },
      { name: 'Next.js', level: 92, experience: '1+ years' },
      { name: 'NestJS', level: 90, experience: '1+ years' },
      { name: 'Remix', level: 90, experience: '6 months' }
    ]
  },
  {
    id: 'databases',
    name: 'Databases',
    icon: Database,
    color: 'from-orange-500 to-red-500',
    skills: [
      { name: 'MySQL', level: 92, experience: '2+ years' },
      { name: 'MongoDB', level: 91, experience: '2+ years' },
      { name: 'MSSQL', level: 90, experience: '1+ years' },
      { name: 'PostgreSQL', level: 93, experience: '1+ years' },
      { name: 'DynamoDB', level: 90, experience: '6 months' }
    ]
  },
  {
    id: 'tools',
    name: 'Tools & Services',
    icon: Wrench,
    color: 'from-indigo-500 to-purple-500',
    skills: [
      { name: 'Git', level: 96, experience: '3+ years' },
      { name: 'GitHub', level: 95, experience: '3+ years' },
      { name: 'Jira', level: 92, experience: '1+ years' },
      { name: 'Postman', level: 94, experience: '2+ years' },
      { name: 'Microsoft Azure', level: 91, experience: '1+ years' },
      { name: 'AWS EC2', level: 90, experience: '1+ years' },
      { name: 'AWS Lambda', level: 91, experience: '1+ years' },
      { name: 'AWS RDS', level: 90, experience: '1+ years' },
      { name: 'Cursor', level: 93, experience: '1+ years' },
      { name: 'Copilot', level: 92, experience: '1+ years' },
      { name: 'Kafka', level: 90, experience: '6 months' },
      { name: 'n8n', level: 91, experience: '1+ years' },
      { name: 'Redis', level: 92, experience: '1+ years' },
      { name: 'Docker', level: 90, experience: '1 year' }
    ]
  },
  {
    id: 'concepts',
    name: 'Concepts & Architecture',
    icon: Brain,
    color: 'from-teal-500 to-blue-500',
    skills: [
      { name: 'Clean Architecture', level: 93, experience: '1+ years' },
      { name: 'Microservices', level: 91, experience: '1 year' },
      { name: 'GraphQL', level: 90, experience: '1 year' },
      { name: 'JWT Auth', level: 94, experience: '2+ years' },
      { name: 'PWA', level: 92, experience: '1+ years' },
      { name: 'Scrum/Agile', level: 93, experience: '1+ years' }
    ]
  }
];

interface SkillBarProps {
  skill: { name: string; level: number; experience: string };
  delay: number;
}

const SkillBar = memo(({ skill, delay }: SkillBarProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => setIsVisible(true), delay);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (barRef.current) {
      observer.observe(barRef.current);
    }

    return () => observer.disconnect();
  }, [delay]);

  return (
    <div ref={barRef} className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="font-medium text-foreground">{skill.name}</span>
        <span className="text-xs text-muted-foreground">{skill.experience}</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-accent to-accent/80 rounded-full transition-all duration-1000 ease-out"
          style={{ 
            width: isVisible ? `${skill.level}%` : '0%',
            transitionDelay: `${delay}ms`
          }}
        />
      </div>
      <div className="text-right">
        <span className="text-xs text-accent font-semibold">{skill.level}%</span>
      </div>
    </div>
  );
});

SkillBar.displayName = 'SkillBar';

const EnhancedSkills = memo(() => {
  const [activeView, setActiveView] = useState<'network' | 'categories'>('network');
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id);
  const { motionProfile } = useMotionSystem();
  const portfolioReady = usePortfolioReady();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const immersiveHandoff =
    portfolioReady &&
    isDesktop &&
    !motionProfile.reducedMotion &&
    motionProfile.features.enableHorizontalStory;
  const activeSkills = skillCategories.find(cat => cat.id === activeCategory);

  const handleViewChange = useCallback((view: 'network' | 'categories') => {
    setActiveView(view);
  }, []);

  const handleCategoryChange = useCallback((categoryId: string) => {
    setActiveCategory(categoryId);
  }, []);
  
  return (
    <section
      id="skills"
      className={cn(
        "section-padding relative overflow-hidden section-divider isolate bg-background",
        immersiveHandoff && "z-[5]",
      )}
      style={
        immersiveHandoff
          ? { marginTop: `-${SCROLL_HANDOFF.skillsOverlapVh}vh` }
          : undefined
      }
    >
      {immersiveHandoff && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-background via-background/90 to-transparent"
          aria-hidden
        />
      )}
      {/* Background Effects */}
      <div className="absolute inset-0 gradient-mesh-bg opacity-20 -z-10" />
      <div className="absolute top-1/3 -right-32 w-64 h-64 bg-accent/10 rounded-full blur-3xl floating -z-10" />
      <div className="absolute bottom-1/4 -left-32 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl floating -z-10" style={{ animationDelay: '2s' }} />
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <ChapterHeader
            chapterId="skills"
            title="Technical Expertise"
            subtitle="A comprehensive overview of my technical skills and professional experience"
          />
        </ScrollReveal>

        {/* View Toggle */}
        <ScrollReveal delay={100}>
          <div className="flex justify-center gap-3 mb-12">
            <button
              onClick={() => handleViewChange('network')}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background outline-none",
                activeView === 'network'
                  ? "bg-gradient-to-r from-accent to-indigo-600 text-white shadow-glow"
                  : "glass hover:glass-premium text-foreground"
              )}
              aria-pressed={activeView === 'network'}
            >
              <Network className="w-4 h-4" />
              Skill Network
            </button>
            <button
              onClick={() => handleViewChange('categories')}
              className={cn(
                "flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background outline-none",
                activeView === 'categories'
                  ? "bg-gradient-to-r from-accent to-indigo-600 text-white shadow-glow"
                  : "glass hover:glass-premium text-foreground"
              )}
              aria-pressed={activeView === 'categories'}
            >
              <Code2 className="w-4 h-4" />
              By Category
            </button>
          </div>
        </ScrollReveal>

        <div className="max-w-6xl mx-auto">
          {/* Skill Network View */}
          {activeView === 'network' && (
            <SkillNetwork />
          )}

          {/* Category View */}
          {activeView === 'categories' && (
            <>
              {/* Category Navigation */}
              <ScrollReveal delay={200}>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {skillCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => handleCategoryChange(category.id)}
                    className={cn(
                      "flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-300 hover:scale-105 focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background outline-none",
                      activeCategory === category.id
                        ? "glass-premium shadow-colored text-accent border-accent/30" 
                        : "glass hover:glass-premium text-muted-foreground hover:text-foreground"
                    )}
                    aria-pressed={activeCategory === category.id}
                  >
                    <Icon className="w-4 h-4" />
                    {category.name}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
          
          {/* Skills Content */}
          {activeSkills && (
            <div key={activeCategory} className="space-y-8">
              {/* Category Header */}
              <ScrollReveal delay={300}>
                <div className="text-center mb-8">
                  <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r ${activeSkills.color} text-white font-semibold shadow-lg`}>
                    {(() => {
                      const Icon = activeSkills.icon;
                      return <Icon className="w-5 h-5" />;
                    })()}
                    {activeSkills.name}
                  </div>
                </div>
              </ScrollReveal>

              {/* Skills Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {activeSkills.skills.map((skill, index) => (
                  <ScrollReveal key={skill.name} delay={400 + index * 100}>
                    <div className="glass-card rounded-xl p-6 hover:shadow-colored transition-all duration-500">
                      <SkillBar skill={skill} delay={index * 100} />
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              {/* Summary Stats */}
              <ScrollReveal delay={600}>
                <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="text-center glass-card rounded-xl p-6">
                    <div className="text-2xl font-bold text-accent mb-1">4+</div>
                    <div className="text-sm text-muted-foreground">Years Coding</div>
                  </div>
                  <div className="text-center glass-card rounded-xl p-6">
                    <div className="text-2xl font-bold text-accent mb-1">25+</div>
                    <div className="text-sm text-muted-foreground">Technologies</div>
                  </div>
                  <div className="text-center glass-card rounded-xl p-6">
                    <div className="text-2xl font-bold text-accent mb-1">10+</div>
                    <div className="text-sm text-muted-foreground">Projects</div>
                  </div>
                  <div className="text-center glass-card rounded-xl p-6">
                    <div className="text-2xl font-bold text-accent mb-1">8</div>
                    <div className="text-sm text-muted-foreground">Dean&apos;s List Terms</div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          )}
            </>
          )}
        </div>
        {!motionProfile.features.enableAmbientEffects && (
          <p className="text-center text-xs uppercase tracking-[0.16em] text-accent/80 mt-8">
            Optimized skills visualization mode enabled
          </p>
        )}
      </div>
    </section>
  );
});

EnhancedSkills.displayName = 'EnhancedSkills';

export default EnhancedSkills;