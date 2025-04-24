import { useRef, useEffect } from "react";
import { Code, Link, Github, Globe } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "DLSU-D Alumni Bazaar Corner",
    description: "A Multi-tenant Progressive Web App (PWA) e-commerce platform for DLSU-D Alumni Association using Blazor WASM and ASP.NET Core Web API.",
    url: "https://dlsudabc.me",
    github: "https://github.com/jyrrahcc",
    technologies: [
      "Blazor WebAssembly", 
      "ASP.NET Core Web API",
      "Clean Architecture",
      "JWT Authentication",
      "SignalR",
      "PayMongo API",
      "Azure"
    ],
    details: [
      "Designed and developed a Multi-tenant Progressive Web App (PWA) e-commerce platform",
      "Implemented JWT-based authentication, Google OAuth 2.0, and Role-Based Access Control",
      "Integrated PayMongo API with webhook verification for seamless online payments",
      "Developed voucher system with auto-generated QR codes for redemption",
      "Built comprehensive reporting and analytics dashboards for platform admins and sellers"
    ]
  },
  {
    id: 2,
    title: "PayMongo Unofficial Client for .Net",
    description: "Contributed to an open-source project with over 1,000+ downloads, enhancing its functionality by developing the Refund API.",
    github: "https://github.com/jyrrahcc",
    technologies: [
      ".NET", 
      "API Development", 
      "Open Source"
    ],
    details: [
      "Contributed new Refund API functionality to the library",
      "Improved documentation and unit test coverage",
      "Collaborated with open source maintainers on implementation standards"
    ]
  },
  {
    id: 3,
    title: "GoGusto Travel Agency",
    description: "A modern travel agency website showcasing tour packages, destinations, and booking services built with React and TailwindCSS.",
    url: "https://gogusto.netlify.app",
    github: "https://github.com/jyrrahcc",
    technologies: [
      "React",
      "TailwindCSS",
      "Framer Motion",
      "React Router",
      "Responsive Design"
    ],
    details: [
      "Designed and developed a responsive travel agency website with modern UI/UX",
      "Implemented smooth page transitions and animations using Framer Motion",
      "Created an intuitive booking system with real-time availability checking",
      "Built interactive destination maps and travel package comparisons",
      "Integrated customer review and rating system"
    ]
  },
  {
    id: 4,
    title: "Derive Travel & Tours",
    description: "A comprehensive travel and tours platform offering customized travel packages, tour bookings, and travel guides.",
    url: "https://derivetravelandtours.netlify.app",
    github: "https://github.com/jyrrahcc",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "TailwindCSS",
      "RESTful API"
    ],
    details: [
      "Developed a full-stack travel platform with custom tour package creation",
      "Implemented secure payment processing and booking management system",
      "Built an admin dashboard for managing tours, bookings, and customer data",
      "Created dynamic travel itinerary builder with drag-and-drop interface",
      "Integrated real-time chat support and automated booking notifications"
    ]
  }
];

const ProjectsSection = () => {
  const projectsRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll(".project-card");
            elements.forEach((el, i) => {
              setTimeout(() => {
                (el as HTMLElement).classList.add("animate-fade-in-up");
              }, i * 300);
            });
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (projectsRef.current) {
      observer.observe(projectsRef.current);
    }

    return () => {
      if (projectsRef.current) {
        observer.unobserve(projectsRef.current);
      }
    };
  }, []);

  return (
    <section id="projects" className="py-20 bg-accent">
      <div className="section-container">
        <h2 className="section-title text-center">
          Featured <span className="text-gradient">Projects</span>
        </h2>

        <div ref={projectsRef} className="mt-12 space-y-16">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-card opacity-0 glass-card rounded-xl overflow-hidden shadow-lg transform transition-all"
            >
              <div className="p-8">
                <div className="flex flex-wrap justify-between items-start mb-6">
                  <h3 className="text-2xl font-bold mb-4 flex items-center">
                    <Code className="mr-3 text-primary" /> {project.title}
                  </h3>
                  <div className="flex space-x-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 glass rounded-full hover:scale-110 transition-transform"
                        aria-label="GitHub repository"
                      >
                        <Github size={20} />
                      </a>
                    )}
                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 glass rounded-full hover:scale-110 transition-transform"
                        aria-label="Live project"
                      >
                        <Link size={20} />
                      </a>
                    )}
                  </div>
                </div>

                <p className="text-muted-foreground mb-6">
                  {project.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold mb-3 text-primary">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="bg-accent/50 text-sm px-3 py-1 rounded-full transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 text-primary">Key Features:</h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm md:text-base">
                    {project.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
