import { memo } from 'react';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { PROJECTS } from '@/constants/projects';
import ChapterHeader from './ChapterHeader';

const ProjectShowcase = memo(() => {
  return (
    <section id="projects" className="relative overflow-hidden section-padding section-divider">
      <div className="absolute inset-0 gradient-mesh-bg opacity-20 pointer-events-none" />
      <div className="absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 right-1/4 w-72 h-72 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <ChapterHeader
          chapterId="projects"
          title="Project Showcase"
          subtitle="An immersive bento gallery of systems, products, and real-world impact."
        />

        <div className="mt-12 grid grid-cols-1 md:grid-cols-6 auto-rows-[minmax(240px,auto)] md:auto-rows-[minmax(230px,auto)] gap-4 md:gap-6">
          {PROJECTS.map((project, index) => {
            const isHeroTile = index === 0 || index === 3;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={[
                  'group relative overflow-hidden rounded-2xl border border-white/10',
                  'bg-card/40 backdrop-blur-sm shadow-[0_10px_35px_-18px_rgba(0,0,0,0.7)]',
                  'md:col-span-3',
                  isHeroTile ? 'md:row-span-2' : 'md:row-span-1',
                  !isHeroTile && index % 2 === 0 ? 'md:col-span-2' : '',
                ].join(' ')}
              >
                <Link to={`/projects/${project.id}`} className="absolute inset-0 z-20" aria-label={`Open ${project.title} details`} />

                <motion.img
                  layoutId={`project-image-${project.id}`}
                  transition={{ type: 'spring', stiffness: 110, damping: 20 }}
                  src={project.assets.cover}
                  alt={project.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover scale-105 transition-transform duration-700 group-hover:scale-110"
                />
                <motion.div
                  layoutId={`project-overlay-${project.id}`}
                  transition={{ type: 'spring', stiffness: 110, damping: 20 }}
                  className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-65 transition-opacity duration-500 group-hover:opacity-80`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/55 to-black/20" />

                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 170, damping: 18 }}
                  className="relative z-10 h-full p-4 sm:p-5 md:p-6 flex flex-col gap-3 md:gap-4"
                >
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-white/75">
                    <span>Project {index + 1}</span>
                    {project.featured && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-[10px] text-white">
                        <Sparkles className="w-3 h-3" />
                        Featured
                      </span>
                    )}
                  </div>

                  <div className="mt-auto min-h-0 space-y-2 md:space-y-3">
                    <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-white leading-tight pr-8 line-clamp-2">{project.title}</h3>
                    <p className="text-cyan-100/95 text-sm md:text-base line-clamp-2">{project.subtitle}</p>

                    <div className="pt-2 flex flex-wrap gap-1.5 md:gap-2">
                      {project.technologies.slice(0, isHeroTile ? 4 : 2).map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] sm:text-[11px] px-2 py-1 rounded-full border border-white/35 bg-white/15 text-white max-w-full truncate"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 inline-flex items-center gap-2 text-sm font-semibold text-white">
                      View details
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                  </div>
                </motion.div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
});

ProjectShowcase.displayName = 'ProjectShowcase';

export default ProjectShowcase;