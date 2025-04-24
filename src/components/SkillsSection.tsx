
import { Code, FileCode, FileJson, Database, Server, GitBranch, Hash, Library } from "lucide-react";

const skills = {
  languages: ["HTML", "CSS", "C#", "C", "C++", "Java", "JavaScript", "TypeScript"],
  frameworks: [
    "ASP.NET Core", 
    "Blazor", 
    "React", 
    "Node.js", 
    "Express.js", 
    "Entity Framework Core", 
    "Bootstrap", 
    "TailwindCSS", 
    "Next.js", 
    "NestJS", 
    "TypeORM", 
    "Spring Boot"
  ],
  databases: ["MySQL", "MongoDB", "MSSQL", "PostgreSQL"],
  webDevelopment: [
    "Full-Stack Development",
    "Progressive Web Apps (PWA)",
    "Scrum",
    "REST APIs",
    "GraphQL",
    "Clean Architecture",
    "Git",
    "GitHub",
    "Jira",
    "Postman",
    "Microsoft Azure",
    "AWS EC2"
  ]
};

const getIcon = (skill: string) => {
  switch (skill.toLowerCase()) {
    case 'html':
      return <FileCode className="mr-2" />;
    case 'css':
      return <FileCode className="mr-2" />;
    case 'c#':
      return <Hash className="mr-2" />;
    case 'c':
      return <Hash className="mr-2" />;
    case 'c++':
      return <Hash className="mr-2" />;
    case 'javascript':
      return <FileJson className="mr-2" />;
    case 'typescript':
      return <Code className="mr-2" />;
    case 'bootstrap':
      return <Library className="mr-2" />;
    case 'react':
      return <Code className="mr-2" />;
    case 'node.js':
      return <Server className="mr-2" />;
    case 'mongodb':
      return <Database className="mr-2" />;
    case 'mysql':
    case 'mssql':
    case 'postgresql':
      return <Database className="mr-2" />;
    case 'git':
      return <GitBranch className="mr-2" />;
    case 'github':
      return <GitBranch className="mr-2" />;
    default:
      return null;
  }
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 bg-background">
      <div className="section-container">
        <h2 className="section-title text-center">
          Technical <span className="text-gradient">Skills</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mt-12">
          <div className="col-span-1 animate-fade-in-up" style={{animationDelay: "0.2s"}}>
            <div className="glass-card rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-center sm:text-left">Languages & Technologies</h3>
              
              <div className="mb-8">
                <h4 className="text-lg font-semibold mb-4 text-primary">Programming Languages</h4>
                <div className="flex flex-wrap gap-3">
                  {skills.languages.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full glass text-sm font-medium transition-transform hover:scale-105 flex items-center"
                    >
                      {getIcon(skill)}{skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="mb-8">
                <h4 className="text-lg font-semibold mb-4 text-primary">Frameworks & Libraries</h4>
                <div className="flex flex-wrap gap-3">
                  {skills.frameworks.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full glass text-sm font-medium transition-transform hover:scale-105 flex items-center"
                    >
                      {getIcon(skill)}{skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="col-span-1 animate-fade-in-up" style={{animationDelay: "0.4s"}}>
            <div className="glass-card rounded-xl p-8">
              <h3 className="text-2xl font-bold mb-6 text-center sm:text-left">Database & Web Development</h3>
              
              <div className="mb-8">
                <h4 className="text-lg font-semibold mb-4 text-primary">Databases</h4>
                <div className="flex flex-wrap gap-3">
                  {skills.databases.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full glass text-sm font-medium transition-transform hover:scale-105 flex items-center"
                    >
                      {getIcon(skill)}{skill}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-lg font-semibold mb-4 text-primary">Web Development</h4>
                <div className="flex flex-wrap gap-3">
                  {skills.webDevelopment.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full glass text-sm font-medium transition-transform hover:scale-105 flex items-center"
                    >
                      {getIcon(skill)}{skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
