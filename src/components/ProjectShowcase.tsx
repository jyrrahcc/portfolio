import { useRef, useEffect, useState, useMemo, memo, useCallback } from 'react';
import { ExternalLink, Github, Star, Search, Filter } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import OptimizedImage from './OptimizedImage';
import { PROJECTS, type Project } from '@/constants/projects';
import { ANIMATION_DELAYS, SCROLL_THRESHOLDS } from '@/constants/animations';

interface ProjectCardProps {
  project: Project;
  index: number;
}

const ProjectCard = memo(({ project, index }: ProjectCardProps) => {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentCard = cardRef.current;
    if (!currentCard) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: SCROLL_THRESHOLDS.VIEWPORT_ENTRY }
    );

    observer.observe(currentCard);
    return () => observer.disconnect();
  }, []);

  return (
    <ScrollReveal delay={index * ANIMATION_DELAYS.SHORT}>
      <article 
        ref={cardRef}
        className="relative group h-full"
        aria-label={`${project.title} project`}
      >
        {/* Main Card */}
        <div className="glass-premium rounded-3xl overflow-hidden h-full flex flex-col hover:shadow-colored transition-all duration-500 hover:-translate-y-2">
          {/* Background Image with Overlay */}
          <div className="relative h-56 overflow-hidden flex-shrink-0">
            <OptimizedImage
              src={project.image}
              alt={`${project.title} - ${project.subtitle}`}
              className="w-full h-full transition-transform duration-700 group-hover:scale-110"
              width={800}
              height={224}
            />
            <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-80 mix-blend-multiply`} aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" aria-hidden="true" />
            
            {/* Featured Badge */}
            {project.featured && (
              <div className="absolute top-4 left-4 flex items-center gap-1 px-3 py-1.5 rounded-full bg-accent text-white text-xs font-semibold backdrop-blur-sm shadow-lg animate-fade-in">
                <Star className="w-3 h-3 fill-current" />
                Featured
              </div>
            )}

            {/* Action Buttons */}
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
              <a 
                href={project.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/20 backdrop-blur-md hover:bg-accent hover:scale-110 transition-all duration-300 shadow-lg"
                aria-label={`Visit ${project.title}`}
              >
                <ExternalLink className="w-4 h-4 text-white" />
              </a>
              <a 
                href={project.github}
                target="_blank" 
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/20 backdrop-blur-md hover:bg-white/30 hover:scale-110 transition-all duration-300 shadow-lg"
                aria-label={`View ${project.title} source`}
              >
                <Github className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 flex flex-col flex-grow">
            <div className="flex flex-col gap-2 mb-4">
              <h3 className="text-xl font-bold font-heading text-foreground group-hover:text-accent transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-accent text-sm font-medium">{project.subtitle}</p>
              <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                {project.description}
              </p>
            </div>

            {/* Technologies */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.slice(0, 4).map((tech, techIndex) => (
                <span 
                  key={tech} 
                  className="tech-tag"
                  style={{ animationDelay: `${techIndex * 0.1}s` }}
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 4 && (
                <span className="tech-tag opacity-70">
                  +{project.technologies.length - 4} more
                </span>
              )}
            </div>

            {/* Action Links */}
            <div className="flex gap-3 mt-auto pt-4 border-t border-border/50">
              <a 
                href={project.link}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex-1 px-4 py-2.5 rounded-lg bg-accent hover:bg-accent/90 text-white transition-all duration-300 font-medium text-sm text-center hover:shadow-lg hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                View Live
              </a>
              <a 
                href={project.github}
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-lg border-2 border-border hover:border-accent hover:bg-accent/10 transition-all duration-300 font-medium text-sm hover:scale-[1.02] flex items-center justify-center gap-2"
              >
                <Github className="w-4 h-4" />
                Code
              </a>
            </div>
          </div>
        </div>
      </article>
    </ScrollReveal>
  );
});

ProjectCard.displayName = 'ProjectCard';

const ProjectShowcase = memo(() => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTech, setSelectedTech] = useState<string>('All');

  // Memoize unique technologies to avoid recalculation
  const allTechnologies = useMemo(
    () => ['All', ...Array.from(new Set(PROJECTS.flatMap(p => p.technologies)))],
    []
  );

  // Memoize filtered projects
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(project => {
      const matchesSearch = 
        project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTech = selectedTech === 'All' || project.technologies.includes(selectedTech);
      return matchesSearch && matchesTech;
    });
  }, [searchTerm, selectedTech]);

  const handleSearchChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleTechChange = useCallback((tech: string) => {
    setSelectedTech(tech);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSearchTerm('');
    setSelectedTech('All');
  }, []);

  return (
    <section id="projects" className="section-padding relative overflow-hidden section-divider">
      {/* Background Effects */}
      <div className="absolute inset-0 gradient-mesh-bg opacity-30" />
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-accent/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      
      <div className="container mx-auto px-4 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="section-title">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="section-subtitle mx-auto">
              A showcase of my recent work and technical contributions to real-world applications
            </p>
          </div>
        </ScrollReveal>

        {/* Search and Filter */}
        <ScrollReveal delay={200}>
          <div className="max-w-4xl mx-auto mb-12">
            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search projects..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-full pl-12 pr-4 py-3 rounded-xl glass-premium focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background outline-none transition-all"
                aria-label="Search projects"
              />
            </div>

            {/* Technology Filter */}
            <div className="flex items-center gap-3 flex-wrap">
              <Filter className="w-5 h-5 text-muted-foreground" />
              <div className="flex flex-wrap gap-2">
                {allTechnologies.slice(0, 8).map((tech) => (
                  <button
                    key={tech}
                    onClick={() => setSelectedTech(tech)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedTech === tech
                        ? 'bg-accent text-white shadow-glow'
                        : 'bg-muted/50 hover:bg-muted text-foreground'
                    }`}
                  >
                    {tech}
                  </button>
                ))}
              </div>
            </div>

            {/* Results Counter */}
            <p className="text-sm text-muted-foreground mt-4 text-center">
              Showing {filteredProjects.length} of {PROJECTS.length} projects
            </p>
          </div>
        </ScrollReveal>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">No projects found matching your criteria.</p>
            <button
              onClick={handleClearFilters}
              className="mt-4 px-6 py-2 rounded-full bg-accent text-white hover:bg-accent/90 transition-all focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-background outline-none"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* Call to Action */}
        <ScrollReveal delay={600}>
          <div className="text-center mt-16">
            <p className="text-muted-foreground mb-6">Want to see more of my work?</p>
            <a 
              href="https://github.com/jyrrahcc" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-accent to-purple-600 text-white font-semibold hover:shadow-glow transition-all duration-300 hover:scale-105"
            >
              <Github className="w-5 h-5" />
              View All Projects on GitHub
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
});

ProjectShowcase.displayName = 'ProjectShowcase';

export default ProjectShowcase;