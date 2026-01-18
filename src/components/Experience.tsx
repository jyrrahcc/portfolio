
import { useState } from 'react';
import { cn } from '@/lib/utils';
import ParallaxWrapper from './ParallaxWrapper';

const experiences = [
  {
    id: 'internship',
    title: 'Full Stack Developer Intern',
    company: 'Dowinn Group',
    location: 'Diosdado Macapagal Blvd, Asean City, Parañaque',
    period: 'January 2025 - April 2025',
    highlights: [
      "Completed intensive intern full stack development training including Node.js, Express.Js, Deno, Spring, Spring Boot NestJS, advanced TypeScript OOP & design patterns, Advanced React, and Next.js.",
      "Led the design, architecture, and development of an enterprise-grade HR Management System from the ground up, applying software development best practices.",
      "Attended regular sprint meetings with the IT Manager and senior developers, receiving consistent recognition for initiative, technical leadership, and effective planning.",
      "Delivered clean, maintainable API code with full Swagger/OpenAPI and Scalar documentation.",
      "Developed advanced authentication and authorization mechanisms using JWT, Google OAuth, Dynamic Role-Based Access Control (RBAC).",
      "Created custom NestJS CLI schematics to automate backend module scaffolding, reducing boilerplate and setup time.",
      "Implemented key HR Management System Modules including Account & User Management, Employee & Organizational Structure, Document & File Management, and more.",
    ]
  }
];

const Experience = () => {
  const [activeTab, setActiveTab] = useState(experiences[0].id);

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-accent/5 rounded-full filter blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full filter blur-3xl"></div>
      
      <div className="container mx-auto px-4">
        <ParallaxWrapper>
          <h2 className="section-title">Work <span className="text-gradient">Experience</span></h2>
          <p className="section-subtitle mx-auto text-center">
            Professional experience and internships that shaped my career
          </p>
        </ParallaxWrapper>

        <div className="mt-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-1">
              <div className="md:sticky md:top-20 glass-card p-1 rounded-xl">
                {experiences.map(exp => (
                  <button
                    key={exp.id}
                    onClick={() => setActiveTab(exp.id)}
                    className={cn(
                      "w-full text-left px-4 py-3 rounded-lg transition-all font-medium",
                      activeTab === exp.id 
                        ? "bg-accent/20 text-accent" 
                        : "hover:bg-accent/5"
                    )}
                  >
                    {exp.company}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="md:col-span-2">
              {experiences.map(exp => (
                <div
                  key={exp.id}
                  className={cn(
                    "glass-card rounded-2xl p-6 md:p-8 transition-all duration-300",
                    activeTab === exp.id 
                      ? "opacity-100 transform translate-y-0" 
                      : "opacity-0 absolute transform translate-y-8 pointer-events-none"
                  )}
                >
                  <h3 className="text-xl sm:text-2xl font-heading font-bold">{exp.title}</h3>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-muted-foreground mt-2 mb-6">
                    <div>
                      <span className="text-accent">{exp.company}</span> • {exp.location}
                    </div>
                    <div className="text-sm">{exp.period}</div>
                  </div>
                  
                  <ul className="space-y-4">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="min-w-2 min-h-2 h-2 w-2 rounded-full bg-accent mt-2"></div>
                        <p>{highlight}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
