
import { Calendar, Briefcase } from "lucide-react";

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 bg-gradient-to-b from-background to-accent">
      <div className="section-container">
        <h2 className="section-title text-center">
          Work <span className="text-gradient">Experience</span> & <span className="text-gradient">Education</span>
        </h2>

        <div className="mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Experience Column */}
            <div className="space-y-10 animate-fade-in-up" style={{animationDelay: "0.2s"}}>
              <h3 className="text-2xl font-bold flex items-center mb-6">
                <Briefcase className="mr-3 text-primary" size={28} />
                Work Experience
              </h3>
              
              <div className="relative pl-8 border-l-2 border-primary">
                <div className="absolute left-[-9px] top-2 w-4 h-4 rounded-full blue-gradient shadow-lg"></div>
                <div className="glass-card p-6 rounded-xl">
                  <h4 className="text-xl font-bold mb-2">Full Stack Developer Intern</h4>
                  <div className="flex items-center mb-4 text-sm text-muted-foreground">
                    <span className="mr-2">Dowinn Group</span>
                    <span className="mx-2">|</span>
                    <span>January 2025 - April 2025</span>
                  </div>
                  <ul className="list-disc pl-6 space-y-3 text-sm md:text-base">
                    <li>Led the design, architecture, and development of an enterprise-grade HR Management System</li>
                    <li>Developed advanced authentication and authorization mechanisms using JWT, Google OAuth, and Dynamic Role-Based Access Control</li>
                    <li>Created custom NestJS CLI schematics to automate backend module scaffolding</li>
                    <li>Implemented key HR Management System Modules including Account & User Management, Employee & Organizational Structure, Document Management, and more</li>
                    <li>Attended sprint meetings with IT Manager and senior developers, receiving recognition for initiative and technical leadership</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education Column */}
            <div className="space-y-10 animate-fade-in-up" style={{animationDelay: "0.4s"}}>
              <h3 className="text-2xl font-bold flex items-center mb-6">
                <Calendar className="mr-3 text-primary" size={28} />
                Education
              </h3>
              
              <div className="relative pl-8 border-l-2 border-primary">
                <div className="absolute left-[-9px] top-2 w-4 h-4 rounded-full blue-gradient shadow-lg"></div>
                <div className="glass-card p-6 rounded-xl">
                  <h4 className="text-xl font-bold mb-2">BS Information Technology</h4>
                  <div className="flex items-center mb-4 text-sm text-muted-foreground">
                    <span className="mr-2">De La Salle University - Dasmariñas</span>
                    <span className="mx-2">|</span>
                    <span>September 2021 - July 2025</span>
                  </div>
                  <p className="mb-4 font-medium">GPA: 3.85/4.00 <span className="text-primary">(Dean's Lister for six consecutive semesters)</span></p>
                  <div>
                    <h5 className="font-semibold mb-2">Relevant Coursework:</h5>
                    <p className="text-muted-foreground">Data Structures and Algorithms, Applications Development and Emerging Technologies, Web Development, Object-Oriented Programming (OOP), System Integration and Architecture</p>
                  </div>
                </div>
              </div>

              <div className="relative pl-8 border-l-2 border-primary">
                <div className="absolute left-[-9px] top-2 w-4 h-4 rounded-full blue-gradient shadow-lg"></div>
                <div className="glass-card p-6 rounded-xl">
                  <h4 className="text-xl font-bold mb-2">Lasallian CodeSpace Bootcamp</h4>
                  <div className="flex items-center mb-4 text-sm text-muted-foreground">
                    <span className="mr-2">De La Salle University</span>
                    <span className="mx-2">|</span>
                    <span>Sep 2023 - July 2024</span>
                  </div>
                  <p className="text-muted-foreground">Completed a rigorous bootcamp in Web Development mastering technologies such as HTML, CSS, JavaScript, Bootstrap, Node.js, and MongoDB. Recognized as Valedictorian for exceptional performance in coursework and capstone projects.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
