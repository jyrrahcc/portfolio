import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PROJECTS } from '@/constants/projects';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const ProjectDetail = () => {
  const { projectId } = useParams();
  const project = PROJECTS.find((item) => item.id === Number(projectId));

  if (!project) {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-24 md:pt-28 pb-16">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
          }}
          className="container mx-auto px-4"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
            }}
          >
            <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to projects
          </Link>
          </motion.div>

          <motion.div
            layoutId={`project-shell-${project.id}`}
            variants={{
              hidden: { opacity: 0, y: 24, scale: 0.985 },
              visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.42, ease: [0.22, 1, 0.36, 1] } },
            }}
            className="mt-6 relative overflow-hidden rounded-3xl border border-white/10"
          >
            <motion.img
              layoutId={`project-image-${project.id}`}
              transition={{ type: 'spring', stiffness: 110, damping: 20 }}
              src={project.image}
              alt={project.title}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <motion.div
              layoutId={`project-overlay-${project.id}`}
              transition={{ type: 'spring', stiffness: 110, damping: 20 }}
              className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-80`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/70 to-black/35" />

            <div className="relative z-10 p-6 md:p-10 lg:p-12 min-h-[420px] flex flex-col justify-end">
              <p className="text-xs md:text-sm uppercase tracking-[0.14em] text-white/80">
                Case Study
              </p>
              <h1 className="text-3xl md:text-5xl font-bold text-white mt-2">{project.title}</h1>
              <p className="text-cyan-100 mt-3">{project.subtitle}</p>
              <p className="text-white/90 mt-5 max-w-4xl leading-relaxed">{project.longDescription}</p>
            </div>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.36 } },
            }}
            className="mt-8 grid lg:grid-cols-3 gap-6"
          >
            <motion.article
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 170, damping: 18 }}
              className="lg:col-span-2 glass-card rounded-2xl p-6 md:p-8"
            >
              <h2 className="text-xl font-semibold mb-4">Project Snapshot</h2>
              <div className="grid sm:grid-cols-3 gap-3">
                <div className="rounded-xl bg-muted/35 p-4">
                  <p className="text-xs text-muted-foreground">Role</p>
                  <p className="font-semibold mt-1">{project.projectSnapshot.role}</p>
                </div>
                <div className="rounded-xl bg-muted/35 p-4">
                  <p className="text-xs text-muted-foreground">Duration</p>
                  <p className="font-semibold mt-1">{project.projectSnapshot.duration}</p>
                </div>
                <div className="rounded-xl bg-muted/35 p-4">
                  <p className="text-xs text-muted-foreground">Team</p>
                  <p className="font-semibold mt-1">{project.projectSnapshot.team}</p>
                </div>
              </div>

              <p className="mt-5 text-muted-foreground leading-relaxed">{project.projectSnapshot.impact}</p>

              <h3 className="text-lg font-semibold mt-8 mb-3">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-xs border border-border bg-muted/35 text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.article>

            <motion.aside
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 170, damping: 18 }}
              className="glass-card rounded-2xl p-6 md:p-8"
            >
              <h2 className="text-xl font-semibold">Project Links</h2>
              <p className="text-sm text-muted-foreground mt-2">
                Explore live deployment and source repository when publicly available.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                {project.link !== '#' ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 font-medium hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit live project
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center rounded-xl bg-muted text-muted-foreground px-4 py-2.5 font-medium">
                    Private live demo
                  </span>
                )}

                {project.github !== '#' ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 font-medium hover:bg-muted/30 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    View source code
                  </a>
                ) : (
                  <span className="inline-flex items-center justify-center rounded-xl bg-muted text-muted-foreground px-4 py-2.5 font-medium">
                    Private repository
                  </span>
                )}
              </div>
            </motion.aside>
          </motion.div>
        </motion.section>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectDetail;
