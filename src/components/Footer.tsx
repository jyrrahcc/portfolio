import { memo } from 'react';
import { Github, Mail, Phone, Linkedin, MapPin } from 'lucide-react';
import QuickActionsPanel from './QuickActionsPanel';

const Footer = memo(() => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-border bg-gradient-to-b from-background to-muted/20">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full filter blur-3xl -z-10" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/5 rounded-full filter blur-3xl -z-10" />
      
      <div className="container mx-auto px-4 py-16 md:py-20">
        <div className="mb-10">
          <p className="text-xs uppercase tracking-[0.18em] text-accent text-center mb-3">
            Conversion Endcap
          </p>
          <h3 className="text-center text-2xl md:text-3xl font-heading font-bold mb-3">
            Ready to move forward?
          </h3>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-6">
            Next steps: explore projects, connect, and start a conversation.
          </p>
          <QuickActionsPanel />
        </div>
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <a href="#home" className="inline-block text-3xl font-heading font-bold text-gradient mb-4 hover:scale-105 transition-transform">
              JY<span className="text-accent">.</span>
            </a>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              Full Stack Developer passionate about building innovative solutions with clean code and modern technologies.
            </p>
            <div className="flex gap-3">
              <a 
                href="https://github.com/jyrrahcc" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass-card flex items-center justify-center hover:bg-accent/20 hover:scale-110 transition-all group"
                aria-label="GitHub Profile"
              >
                <Github className="h-5 w-5 group-hover:text-accent transition-colors" />
              </a>
              <a 
                href="https://www.linkedin.com/in/john-yrrah-cabiles-b789312b0"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg glass-card flex items-center justify-center hover:bg-accent/20 hover:scale-110 transition-all group"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="h-5 w-5 group-hover:text-accent transition-colors" />
              </a>
              <a 
                href="mailto:jyrrahcc@gmail.com"
                className="w-10 h-10 rounded-lg glass-card flex items-center justify-center hover:bg-accent/20 hover:scale-110 transition-all group"
                aria-label="Send Email"
              >
                <Mail className="h-5 w-5 group-hover:text-accent transition-colors" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-3">
              <a href="#home" className="text-muted-foreground hover:text-accent transition-colors w-fit">Home</a>
              <a href="#about" className="text-muted-foreground hover:text-accent transition-colors w-fit">About</a>
              <a href="#experience" className="text-muted-foreground hover:text-accent transition-colors w-fit">Experience</a>
              <a href="#skills" className="text-muted-foreground hover:text-accent transition-colors w-fit">Skills</a>
              <a href="#projects" className="text-muted-foreground hover:text-accent transition-colors w-fit">Projects</a>
              <a href="#contact" className="text-muted-foreground hover:text-accent transition-colors w-fit">Contact</a>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">Get in Touch</h3>
            <div className="flex flex-col gap-4">
              <a 
                href="mailto:jyrrahcc@gmail.com"
                className="flex items-start gap-3 text-muted-foreground hover:text-accent transition-colors group"
              >
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0 group-hover:text-accent transition-colors" />
                <span className="break-all">jyrrahcc@gmail.com</span>
              </a>
              <a 
                href="tel:09569549490"
                className="flex items-center gap-3 text-muted-foreground hover:text-accent transition-colors group"
              >
                <Phone className="h-5 w-5 flex-shrink-0 group-hover:text-accent transition-colors" />
                <span>+63 956 954 9490</span>
              </a>
              <div className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>Silang, Cavite, Philippines</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              &copy; {currentYear} John Yrrah Cabiles. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
