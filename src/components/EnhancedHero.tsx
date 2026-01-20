import { useEffect, useRef, useMemo, useCallback, memo } from 'react';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { TypeAnimation } from 'react-type-animation';
import { useThrottle } from '@/hooks/useThrottle';
import { useLenis } from '@/hooks/useLenis';
import { ANIMATION_DELAYS, THROTTLE_DELAYS } from '@/constants/animations';

const EnhancedHero = memo(() => {
  const heroRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  
  const stats = useMemo(() => [
    { label: 'Projects Delivered', value: '15+' },
    { label: 'Technologies', value: '10+' },
    { label: 'On-Time Delivery', value: '100%' }
  ], []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!heroRef.current) return;
    
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    const xPos = (clientX / innerWidth) * 100;
    const yPos = (clientY / innerHeight) * 100;
    
    const bg = heroRef.current.querySelector('.hero-bg');
    if (bg) {
      (bg as HTMLElement).style.transform = `translate(${xPos * 0.02}px, ${yPos * 0.02}px)`;
    }
  }, []);

  const throttledMouseMove = useThrottle(handleMouseMove, THROTTLE_DELAYS.MOUSE_MOVE);

  useEffect(() => {
    window.addEventListener('mousemove', throttledMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', throttledMouseMove);
  }, [throttledMouseMove]);


  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden pt-[110px] sm:pt-40 pb-16" ref={heroRef}>
      {/* Animated Background */}
      <div className="hero-bg absolute inset-0 gradient-mesh-bg opacity-40" />
      
      {/* Floating Elements */}
      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-accent/20 rounded-full blur-xl floating" />
      <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-purple-500/20 rounded-full blur-xl floating" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/6 w-16 h-16 bg-blue-500/20 rounded-full blur-xl floating" style={{ animationDelay: '2s' }} />
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 text-center">
        <ScrollReveal delay={ANIMATION_DELAYS.SHORT}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4">
            John Yrrah <span className="text-gradient">Cabiles</span>
          </h1>
        </ScrollReveal>

        <ScrollReveal delay={400}>
          <div className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 min-h-[40px]">
            <TypeAnimation
              sequence={[
                'Full Stack Developer',
                2000,
                'Software Engineer',
                2000,
                'Problem Solver',
                2000,
                'Clean Code Advocate',
                2000,
              ]}
              wrapper="span"
              speed={50}
              className="text-gradient"
              repeat={Infinity}
            />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={500}>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
            Passionate about developing scalable and maintainable software solutions with expertise in modern web technologies and clean architecture principles.
          </p>
        </ScrollReveal>

        {/* Stats Ticker */}
        <ScrollReveal delay={550}>
          <div className="flex flex-wrap items-center justify-center gap-6 mb-8 px-4">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-gradient">{stat.value}</div>
                <div className="text-xs md:text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal delay={600}>
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <a 
              href="#contact" 
              className="px-8 py-3 rounded-full bg-gradient-to-r from-accent to-indigo-600 text-white font-semibold hover:shadow-glow transition-all duration-300 hover:scale-105"
            >
              Get In Touch
            </a>
            <a 
              href="/Latest_Resume.pdf" 
              download
              className="group px-8 py-3 rounded-full border-2 border-accent text-accent hover:bg-accent hover:text-white transition-all duration-300 font-semibold hover:scale-105 flex items-center gap-2"
            >
              <Download className="w-4 h-4 group-hover:animate-bounce" />
              Download CV
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={700}>
          <div className="flex justify-center gap-6 mb-12">
            <a 
              href="https://github.com/jyrrahcc" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 rounded-full glass hover:glass-premium transition-all duration-300 hover:scale-110 hover:shadow-glow group"
              aria-label="GitHub Profile"
            >
              <Github className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors" />
            </a>
            <a 
              href="https://www.linkedin.com/in/john-yrrah-cabiles-b789312b0" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-4 rounded-full glass hover:glass-premium transition-all duration-300 hover:scale-110 hover:shadow-glow group"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors" />
            </a>
            <a 
              href="mailto:jyrrahcc@gmail.com"
              className="p-4 rounded-full glass hover:glass-premium transition-all duration-300 hover:scale-110 hover:shadow-glow group"
              aria-label="Email Contact"
            >
              <Mail className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors" />
            </a>
          </div>
        </ScrollReveal>

        {/* Floating Stats */}
        <div className="absolute top-1/2 left-8 transform -translate-y-1/2 hidden xl:block">
          <ScrollReveal delay={1000}>
            <div className="glass-card rounded-2xl p-6 text-left">
              <div className="text-2xl font-bold text-accent">3.86</div>
              <div className="text-sm text-muted-foreground">GPA</div>
              <div className="text-xs text-muted-foreground mt-1">Summa Cum Laude</div>
            </div>
          </ScrollReveal>
        </div>

        <div className="absolute top-1/2 right-8 transform -translate-y-1/2 hidden xl:block">
          <ScrollReveal delay={1200}>
            <div className="glass-card rounded-2xl p-6 text-left">
              <div className="text-2xl font-bold text-accent">2+</div>
              <div className="text-sm text-muted-foreground">Years</div>
              <div className="text-xs text-muted-foreground mt-1">Coding Experience</div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
});

EnhancedHero.displayName = 'EnhancedHero';

export default EnhancedHero;