
import { User, Briefcase, Code } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-accent to-background">
      <div className="section-container">
        <h2 className="section-title text-center">
          About <span className="text-gradient">Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="glass-card p-6 rounded-xl transition-transform hover:translate-y-[-5px] animate-fade-in-up" style={{animationDelay: "0.1s"}}>
            <div className="flex flex-col items-center text-center">
              <div className="p-3 rounded-full blue-gradient mb-4 shadow-lg">
                <User size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Who I Am</h3>
              <p className="text-muted-foreground">
                A motivated and detail-oriented graduating BS Information Technology student with a passion for developing scalable and maintainable software solutions.
              </p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl transition-transform hover:translate-y-[-5px] animate-fade-in-up" style={{animationDelay: "0.3s"}}>
            <div className="flex flex-col items-center text-center">
              <div className="p-3 rounded-full blue-gradient mb-4 shadow-lg">
                <Briefcase size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Experience</h3>
              <p className="text-muted-foreground">
                Full Stack Developer Intern at Dowinn Group, where I led the design and development of an enterprise-grade HR Management System applying software development best practices.
              </p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl transition-transform hover:translate-y-[-5px] animate-fade-in-up" style={{animationDelay: "0.5s"}}>
            <div className="flex flex-col items-center text-center">
              <div className="p-3 rounded-full blue-gradient mb-4 shadow-lg">
                <Code size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Education</h3>
              <p className="text-muted-foreground">
                BS Information Technology at De La Salle University - Dasmariñas with a GPA of 3.85/4.00 and Dean's Lister for six consecutive semesters.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 glass-card rounded-xl p-8 animate-fade-in-up">
          <p className="text-lg leading-relaxed mb-6">
            I am a passionate Full Stack Developer with a strong foundation in both frontend and backend technologies. My academic journey at De La Salle University - Dasmariñas has equipped me with comprehensive knowledge in software development, while my internship experience has provided practical insights into building enterprise-grade applications.
          </p>
          <p className="text-lg leading-relaxed mb-6">
            I excel in designing and implementing scalable, maintainable software solutions using modern technologies and frameworks. My approach to development combines technical excellence with a focus on creating intuitive, user-friendly experiences.
          </p>
          <p className="text-lg leading-relaxed">
            I'm constantly learning and adapting to new technologies, with a particular interest in building robust web applications that solve real-world problems. I'm seeking opportunities to contribute my technical skills, learn from experienced professionals, and grow in a dynamic environment.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
