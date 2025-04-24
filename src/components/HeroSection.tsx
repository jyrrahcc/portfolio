import { Github, Linkedin, Mail } from "lucide-react";
import { useEffect, useRef } from "react";

const HeroSection = () => {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!parallaxRef.current) return;

      const layers = parallaxRef.current.querySelectorAll(".layer");
      const x = (window.innerWidth - e.pageX * 2) / 100;
      const y = (window.innerHeight - e.pageY * 2) / 100;

      layers.forEach((layer, i) => {
        const speed = (i + 1) * 0.2;
        const htmlLayer = layer as HTMLElement;
        htmlLayer.style.transform = `translateX(${x * speed}px) translateY(${
          y * speed
        }px)`;
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-b from-background to-accent pt-16">
      <div
        ref={parallaxRef}
        className="absolute inset-0 z-0 opacity-20 overflow-hidden"
      >
        <div className="layer absolute top-[10%] left-[15%] w-96 h-96 rounded-full bg-blue-500 blur-3xl opacity-20"></div>
        <div className="layer absolute top-[30%] right-[10%] w-80 h-80 rounded-full bg-cyan-400 blur-3xl opacity-20"></div>
        <div className="layer absolute bottom-[15%] left-[30%] w-72 h-72 rounded-full bg-indigo-600 blur-3xl opacity-20"></div>
      </div>

      <div className="section-container relative z-10 flex flex-col-reverse md:flex-row items-center justify-between">
        <div className="md:w-1/2 space-y-8 text-center md:text-left animate-fade-in-up" style={{animationDelay: "0.2s"}}>
          <div>
            <h2 className="text-2xl font-medium mb-2">Hello, I'm</h2>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-poppins mb-4 hero-text-shadow">
              <span className="text-gradient">John Yrrah Cabiles</span>
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-medium mb-6">
              Full Stack Developer
            </h2>
            <p className="text-lg max-w-lg mx-auto md:mx-0 text-muted-foreground">
              Motivated and detail-oriented BS Information Technology student, passionate about 
              developing scalable and maintainable software solutions.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="#contact"
              className="px-6 py-3 blue-gradient text-white rounded-full shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              Contact Me
            </a>
            <a
              href="#projects"
              className="px-6 py-3 glass-card rounded-full hover:shadow-lg transition-all transform hover:-translate-y-1"
            >
              View My Work
            </a>
          </div>

          <div className="flex gap-6 justify-center md:justify-start">
            <a
              href="https://github.com/jyrrahcc"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 glass-card rounded-full hover:scale-110 transition-transform"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="mailto:jyrrahcc@gmail.com"
              className="p-2 glass-card rounded-full hover:scale-110 transition-transform"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/john-yrrah-cabiles-b789312b0"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 glass-card rounded-full hover:scale-110 transition-transform"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
          </div>
        </div>

        <div className="md:w-1/2 flex justify-center mb-10 md:mb-0">
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500 rounded-full blur-3xl opacity-20 animate-pulse-slow"></div>
            <div className="relative z-10">
              <svg
                width="380"
                height="380"
                viewBox="0 0 380 380"
                className="animate-slow-spin"
              >
                <circle cx="190" cy="190" r="180" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="8 8" className="text-primary/50" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 rounded-full glass-card overflow-hidden border-4 border-primary animate-float">
                  <div className="w-full h-full bg-gradient-to-br from-blue-600 to-cyan-400"></div>
                </div>
              </div>
              <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                <div className="font-bold text-white text-center font-poppins">
                  <span className="text-4xl">JC</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
