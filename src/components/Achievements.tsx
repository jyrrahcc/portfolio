import { Award, Trophy, Target, Code, Users } from 'lucide-react';
import { memo } from 'react';
import ScrollReveal from './ScrollReveal';
import Tilt3D from './Tilt3D';
import StaggerChildren from './StaggerChildren';

const achievements = [
  {
    id: 1,
    icon: Trophy,
    title: 'Valedictorian',
    subtitle: 'DLSU-D CCSIT 2024',
    description: 'Graduated with highest honors in Computer Science',
    color: 'from-yellow-500 to-orange-500',
    stats: 'Highest Honors'
  },
  {
    id: 2,
    icon: Award,
    title: 'Dean\'s Lister',
    subtitle: 'All Academic Terms',
    description: 'Consistent academic excellence throughout college',
    color: 'from-blue-500 to-indigo-500',
    stats: '8 Terms'
  },
  {
    id: 4,
    icon: Target,
    title: '100% Project Success',
    subtitle: 'Professional Track Record',
    description: 'All projects delivered on-time and to specification',
    color: 'from-green-500 to-emerald-500',
    stats: '15+ Projects'
  },
  {
    id: 5,
    icon: Code,
    title: 'Full Stack Certified',
    subtitle: 'Multiple Technologies',
    description: 'Proficient in 10+ frameworks and technologies',
    color: 'from-cyan-500 to-blue-500',
    stats: '10+ Tech'
  },
  {
    id: 6,
    icon: Users,
    title: 'Team Leadership',
    subtitle: 'Project Management',
    description: 'Led multiple teams in academic and professional projects',
    color: 'from-red-500 to-rose-500',
    stats: '5+ Teams'
  }
];

const AchievementCard = memo(({ achievement, index }: { achievement: typeof achievements[0], index: number }) => {
  const Icon = achievement.icon;
  
  return (
    <Tilt3D maxTilt={8} scale={1.05}>
      <div className="relative group h-full">
        <div className="glass-premium rounded-2xl p-6 h-full flex flex-col items-center text-center hover:shadow-colored transition-all duration-500">
          {/* Icon with gradient background */}
          <div className={`relative mb-4`}>
            <div className={`absolute inset-0 bg-gradient-to-br ${achievement.color} opacity-20 rounded-2xl blur-xl group-hover:opacity-30 transition-opacity`} />
            <div className={`relative p-4 rounded-2xl bg-gradient-to-br ${achievement.color}`}>
              <Icon className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* Stats Badge */}
          <div className="mb-3 px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-semibold border border-accent/20">
            {achievement.stats}
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-foreground mb-1">
            {achievement.title}
          </h3>
          
          {/* Subtitle */}
          <p className="text-sm text-accent font-medium mb-2">
            {achievement.subtitle}
          </p>

          {/* Description */}
          <p className="text-sm text-muted-foreground leading-relaxed">
            {achievement.description}
          </p>
        </div>
      </div>
    </Tilt3D>
  );
});

AchievementCard.displayName = 'AchievementCard';

const Achievements = memo(() => {
  return (
    <section id="achievements" className="section-padding relative overflow-hidden bg-muted/30 section-divider">
      {/* Background Effects */}
      <div className="absolute inset-0 gradient-mesh-bg opacity-30" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="section-title">
              Achievements & <span className="text-gradient">Recognition</span>
            </h2>
            <p className="section-subtitle mx-auto">
              Highlights of academic excellence and professional accomplishments
            </p>
          </div>
        </ScrollReveal>

        {/* Achievements Grid */}
        <StaggerChildren staggerDelay={100} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {achievements.map((achievement, index) => (
            <AchievementCard key={achievement.id} achievement={achievement} index={index} />
          ))}
        </StaggerChildren>

        {/* Call to Action */}
        <ScrollReveal delay={600}>
          <div className="text-center mt-16">
            <p className="text-muted-foreground mb-4">
              Ready to add value to your team
            </p>
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-accent to-indigo-600 text-white font-semibold hover:shadow-glow transition-all duration-300 hover:scale-105"
            >
              Let's Work Together
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
});

Achievements.displayName = 'Achievements';

export default Achievements;
