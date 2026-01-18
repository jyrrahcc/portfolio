
import { useState, memo, useCallback } from 'react';
import { cn } from '@/lib/utils';
import ParallaxWrapper from './ParallaxWrapper';

const skillCategories = [
  {
    id: 'languages',
    name: 'Languages',
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'C#', 'C', 'Java']
  },
  {
    id: 'frameworks',
    name: 'Frameworks & Libraries',
    skills: ['React', 'Node.js', 'Express.js', 'ASP.NET Core', 'Blazor', 'Next.js', 'NestJS', 'TypeORM', 'Spring Boot', 'Entity Framework Core', 'Bootstrap', 'TailwindCSS']
  },
  {
    id: 'databases',
    name: 'Databases',
    skills: ['MySQL', 'MongoDB', 'MSSQL', 'PostgreSQL']
  },
  {
    id: 'others',
    name: 'Other Technologies',
    skills: ['Git', 'GitHub', 'REST APIs', 'GraphQL', 'Clean Architecture', 'Jira', 'Microsoft Azure', 'AWS EC2', 'Postman', 'Progressive Web Apps (PWA)', 'Scrum']
  }
];

const Skills = memo(() => {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id);
  
  const handleCategoryChange = useCallback((categoryId: string) => {
    setActiveCategory(categoryId);
  }, []);
  
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute right-0 top-1/4 w-80 h-80 bg-accent/5 rounded-full filter blur-3xl"></div>
      <div className="absolute left-1/3 bottom-0 w-96 h-96 bg-indigo-500/5 rounded-full filter blur-3xl"></div>
      
      <div className="container mx-auto px-4">
        <ParallaxWrapper>
          <h2 className="section-title">Technical <span className="text-gradient">Skills</span></h2>
          <p className="section-subtitle mx-auto text-center">
            Technologies and tools I've worked with
          </p>
        </ParallaxWrapper>

        <div className="mt-12">
          {/* Category tabs */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {skillCategories.map(category => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.id)}
                className={cn(
                  "px-4 py-2 rounded-md font-medium text-sm transition-all",
                  activeCategory === category.id
                    ? "bg-accent text-white shadow-md" 
                    : "bg-muted hover:bg-muted/80"
                )}
              >
                {category.name}
              </button>
            ))}
          </div>
          
          {/* Skills grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {skillCategories.map(category => (
              category.id === activeCategory && (
                category.skills.map((skill, index) => (
                  <ParallaxWrapper key={skill} speed={0.15}>
                    <div 
                      className="glass-card rounded-xl p-5 flex items-center justify-center aspect-square transition-all hover:scale-105 hover:shadow-lg cursor-default"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <span className="font-medium text-center">{skill}</span>
                    </div>
                  </ParallaxWrapper>
                ))
              )
            ))}
          </div>
        </div>
      </div>
    </section>
  );
});

Skills.displayName = 'Skills';

export default Skills;
