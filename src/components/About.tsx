import { memo } from 'react';
import ParallaxWrapper from './ParallaxWrapper';

const About = memo(() => {
  return (
    <section id="about" className="section-padding relative overflow-hidden section-divider">
      {/* Background decorations */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl -z-10"></div>
      <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-indigo-500/5 rounded-full filter blur-2xl -z-10"></div>

      <div className="container mx-auto px-4">
        <ParallaxWrapper>
          <h2 className="section-title">About <span className="text-gradient">Me</span></h2>
          <p className="section-subtitle mx-auto text-center">
            Summa Cum Laude graduate and Junior Full Stack Developer passionate about building innovative solutions
          </p>
        </ParallaxWrapper>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-start mt-12 lg:mt-16">
          <ParallaxWrapper speed={0.3} className="glass-card rounded-2xl p-6 md:p-8 lg:p-10">
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-heading font-semibold mb-4 text-accent">About Me</h3>
                <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                  I'm a <span className="font-semibold text-foreground">Summa Cum Laude graduate</span> with a 3.86 GPA, currently working as a Junior Full Stack Developer at Dowinn Group. My academic journey was marked by consistent excellence, achieving Dean's Lister status for all semesters and graduating at the top of my class.
                </p>
              </div>
              <div>
                <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                  I'm passionate about developing <span className="font-semibold text-foreground">scalable and maintainable</span> software solutions using modern technologies. Currently, I'm continuously developing an HR Management System using React, Vite, and NestJS, while also contributing to enterprise-level projects including custodial crypto wallet systems and internal admin platforms.
                </p>
              </div>
              <div>
                <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                  I take pride in writing clean, efficient code and following best practices in software development. My experience spans from frontend frameworks like React and Blazor to backend systems with Node.js, NestJS, and ASP.NET Core, with expertise in real-time systems, workflow automation, and secure financial applications.
                </p>
              </div>
            </div>
          </ParallaxWrapper>
          
          <ParallaxWrapper speed={0.7}>
            <div className="space-y-6">
              <div className="glass-card rounded-2xl p-6 md:p-8 border-l-4 border-l-accent">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-heading font-bold text-xl text-foreground">Education</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                      <h4 className="font-semibold text-foreground">De La Salle University - Dasmariñas</h4>
                      <span className="text-sm text-muted-foreground font-medium">2022 - 2025</span>
                    </div>
                    <p className="text-accent font-medium mb-2">BS Information Technology - Major in Web Development</p>
                    <div className="space-y-1">
                      <p className="text-sm text-foreground">
                        <span className="font-semibold">GPA:</span> 3.86/4.00
                      </p>
                      <p className="text-sm text-muted-foreground">Summa Cum Laude • Dean's Lister for all semesters</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 md:p-8 border-l-4 border-l-purple-500">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="font-heading font-bold text-xl text-foreground">Certifications</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                      <h4 className="font-semibold text-foreground">Lasallian CodeSpace Bootcamp</h4>
                      <span className="text-sm text-muted-foreground font-medium">Sep 2023 - July 2024</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                      Completed a rigorous bootcamp in Web Development mastering technologies such as HTML, CSS, JavaScript, Bootstrap, Node.js, and MongoDB.
                    </p>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium">
                      <span>🏆</span>
                      <span>Recognized as Valedictorian</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </ParallaxWrapper>
        </div>
      </div>
    </section>
  );
});

About.displayName = 'About';

export default About;
