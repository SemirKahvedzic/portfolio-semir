import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, Mail, Linkedin, MapPin } from "lucide-react";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-pattern">
      {/* Subtle gradient overlay */}
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Decorative elements - hidden on mobile for performance */}
      <div className="absolute top-1/4 left-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl hidden md:block" />
      <div className="absolute bottom-1/4 right-10 w-80 h-80 bg-accent/5 rounded-full blur-3xl hidden md:block" />
      
      <div className="container mx-auto px-4 sm:px-6 z-10 pt-24 pb-12 md:pt-20 md:pb-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Profile Image */}
          <div className="flex-shrink-0 animate-fade-up">
            <div className="relative">
              <div className="w-40 h-40 sm:w-52 sm:h-52 md:w-56 md:h-56 lg:w-72 lg:h-72 rounded-2xl overflow-hidden shadow-elegant border border-border/50">
                <img 
                  src="/profile-hero-optimized.webp" 
                  alt="Semir Kahvedzic - QA Engineer" 
                  className="w-full h-full object-cover"
                  width="288"
                  height="288"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              {/* Decorative accent */}
              <div className="absolute -bottom-2 -right-2 sm:-bottom-3 sm:-right-3 w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gradient-primary rounded-2xl -z-10 opacity-50" />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <Badge variant="outline" className="mb-3 sm:mb-4 border-primary/30 text-primary bg-primary/5 text-xs sm:text-sm">
                Available for Opportunities
              </Badge>
            </div>
            
            <h1 className="animate-fade-up text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-heading font-bold mb-3 sm:mb-4 text-foreground" style={{ animationDelay: '0.2s' }}>
              Semir Kahvedžić
            </h1>
            
            <p className="animate-fade-up text-lg sm:text-xl md:text-2xl text-muted-foreground mb-4 sm:mb-6 font-medium" style={{ animationDelay: '0.3s' }}>
              Software Quality Assurance Engineer
            </p>
            
            <p className="animate-fade-up text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed px-2 sm:px-0" style={{ animationDelay: '0.4s' }}>
              Specialized in penetration testing, security assessment, and test automation using Playwright, Python, and OWASP ZAP. 4+ years of experience ensuring software reliability.
            </p>

            {/* Contact Info */}
            <div className="animate-fade-up flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-2 sm:gap-4 mb-6 sm:mb-8 text-xs sm:text-sm text-muted-foreground" style={{ animationDelay: '0.5s' }}>
              <a href="mailto:semirfsk@gmail.com" className="flex items-center justify-center sm:justify-start gap-2 hover:text-primary transition-colors py-1">
                <Mail size={14} className="sm:w-4 sm:h-4" />
                <span>semirfsk@gmail.com</span>
              </a>
              <a href="https://linkedin.com/in/semir-kahvedžić-469482238" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center sm:justify-start gap-2 hover:text-primary transition-colors py-1">
                <Linkedin size={14} className="sm:w-4 sm:h-4" />
                <span>LinkedIn</span>
              </a>
              <div className="flex items-center justify-center sm:justify-start gap-2 py-1">
                <MapPin size={14} className="sm:w-4 sm:h-4" />
                <span>Sarajevo, Bosnia</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="animate-fade-up flex flex-col sm:flex-row gap-3 justify-center lg:justify-start" style={{ animationDelay: '0.6s' }}>
              <Button size="lg" onClick={() => scrollToSection('contact')} className="font-medium w-full sm:w-auto">
                Get In Touch
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection('experience')} className="font-medium w-full sm:w-auto">
                View Experience
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block animate-fade-in" style={{ animationDelay: '1s' }}>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => scrollToSection('skills')} 
            className="text-muted-foreground hover:text-primary animate-bounce"
            aria-label="Scroll to skills section"
          >
            <ArrowDown size={24} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;