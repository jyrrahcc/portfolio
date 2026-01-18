
import { memo } from 'react';
import ParallaxWrapper from './ParallaxWrapper';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'DLSU-D Alumni Bazaar Corner',
    subtitle: 'Capstone Project',
    description: 'Multi-tenant Progressive Web App (PWA) e-commerce platform for DLSU-D Alumni Association using Blazor WASM and ASP.NET Core Web API, incorporating clean architecture.',
    technologies: ['ASP.NET Core', 'Blazor WebAssembly', 'Clean Architecture', 'SignalR', 'JWT Auth', 'PayMongo API'],
    link: 'https://dlsudabc.me',
    github: 'https://github.com/jyrrahcc',
    image: 'https://placehold.co/600x400/1a1f2c/d6d6d6?text=DLSU-D+Alumni+Bazaar+Corner'
  },
  {
    id: 2,
    title: 'GoGusto',
    subtitle: 'Travel Agency Website',
    description: 'Modern travel agency website with booking features, destination listings, and interactive maps. Built with responsive design for optimal user experience across all devices.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB'],
    link: 'https://gogusto.netlify.com',
    github: 'https://github.com/jyrrahcc',
    image: 'https://placehold.co/600x400/1a1f2c/d6d6d6?text=GoGusto'
  },
  {
    id: 3,
    title: 'Derive Travel & Tours',
    subtitle: 'Tour Booking Platform',
    description: 'Full-featured travel and tour booking platform with admin dashboard, payment integration, and customer management system.',
    technologies: ['Next.js', 'TypeScript', 'TailwindCSS', 'Prisma', 'PostgreSQL'],
    link: 'https://derivetravelandtours.netlify.com',
    github: 'https://github.com/jyrrahcc',
    image: 'https://placehold.co/600x400/1a1f2c/d6d6d6?text=Derive+Travel+%26+Tours'
  }
];

const Projects = memo(() => {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute left-0 top-1/3 w-72 h-72 bg-accent/5 rounded-full filter blur-3xl"></div>
      <div className="absolute right-1/4 bottom-0 w-80 h-80 bg-indigo-500/5 rounded-full filter blur-3xl"></div>
      
      <div className="container mx-auto px-4">
        <ParallaxWrapper>
          <h2 className="section-title">Featured <span className="text-gradient">Projects</span></h2>
          <p className="section-subtitle mx-auto text-center">
            A showcase of my recent work and contributions
          </p>
        </ParallaxWrapper>

        <div className="mt-12 grid gap-12">
          {projects.map((project, index) => (
            <div 
              key={project.id}
              className={`grid md:grid-cols-2 gap-8 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <ParallaxWrapper speed={0.2}>
                <div className="relative overflow-hidden rounded-2xl group">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                    <div className="flex gap-4">
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-accent text-white hover:bg-accent/80 transition-colors"
                        aria-label={`Visit ${project.title} website`}
                      >
                        <ExternalLink className="h-5 w-5" />
                      </a>
                      <a 
                        href={project.github}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-white/10 backdrop-blur-md hover:bg-white/20 transition-colors"
                        aria-label={`View ${project.title} source code`}
                      >
                        <Github className="h-5 w-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </ParallaxWrapper>
              
              <ParallaxWrapper speed={0.4}>
                <div className="glass-card rounded-2xl p-6 md:p-8 h-full flex flex-col">
                  <h3 className="text-2xl font-heading font-bold">{project.title}</h3>
                  <p className="text-accent text-sm mt-1 mb-4">{project.subtitle}</p>
                  <p className="mb-6">{project.description}</p>
                  
                  <div className="mt-auto">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map(tech => (
                        <span 
                          key={tech} 
                          className="px-3 py-1 text-xs rounded-full bg-accent/10 text-accent"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-4">
                      <a 
                        href={project.link}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="px-5 py-2 rounded-md bg-accent hover:bg-accent/90 text-white transition-colors font-medium flex items-center gap-2 text-sm"
                      >
                        Visit Site <ExternalLink className="h-4 w-4" />
                      </a>
                      <a 
                        href={project.github}
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="px-5 py-2 rounded-md border border-border hover:bg-muted transition-colors font-medium flex items-center gap-2 text-sm"
                      >
                        View Code <Github className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </ParallaxWrapper>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});

Projects.displayName = 'Projects';

export default Projects;
