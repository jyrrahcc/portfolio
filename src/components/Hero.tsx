
import { useEffect, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import ParallaxWrapper from './ParallaxWrapper';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section 
      id="home" 
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-16"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 bg-tech-pattern opacity-[0.03] z-0"></div>
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-accent/10 rounded-full filter blur-3xl animate-float"></div>
      <div className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-indigo-500/10 rounded-full filter blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
      
      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <ParallaxWrapper className="text-center">
          <div className={`transition-all duration-700 transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <p className="text-accent font-medium mb-5">Hello, my name is</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              JOHN YRRAH <span className="text-gradient">CABILES</span>
            </h1>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-muted-foreground mb-10">
              <span className="text-gradient">FULL STACK DEVELOPER</span> with a passion for building
              <br className="hidden md:block" /> scalable and maintainable software solutions.
            </h2>
          </div>

          <div className={`flex flex-col sm:flex-row items-center justify-center gap-4 mt-8 transition-all duration-700 delay-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <a 
              href="#contact" 
              className="px-6 py-3 rounded-md bg-accent hover:bg-accent/90 text-white font-medium transition-all"
            >
              Contact Me
            </a>
            <a 
              href="#projects" 
              className="px-6 py-3 rounded-md border border-border hover:bg-muted transition-all"
            >
              View My Work
            </a>
          </div>
        </ParallaxWrapper>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
          <p className="text-sm text-muted-foreground mb-2">Scroll Down</p>
          <ArrowDown className="h-5 w-5 text-accent" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
