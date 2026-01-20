import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, Mail, Linkedin, MapPin, Sparkles } from "lucide-react";
import MemphisShapes from "@/components/MemphisShapes";

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-pattern">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Memphis floating shapes */}
      <MemphisShapes />
      
      <div className="container mx-auto px-4 sm:px-6 z-10 pt-24 pb-12 md:pt-20 md:pb-8">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Profile Image - Cartoon box style */}
          <div className="flex-shrink-0 animate-fade-up">
            <div className="relative">
              {/* Fun offset shadow box */}
              <div className="absolute inset-0 bg-primary rounded-3xl translate-x-3 translate-y-3" />
              <div className="relative w-40 h-40 sm:w-52 sm:h-52 md:w-56 md:h-56 lg:w-72 lg:h-72 rounded-3xl overflow-hidden border-4 border-foreground/20 bg-card">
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
              {/* Decorative shapes */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-accent rounded-full animate-float" style={{ animationDelay: '0.5s' }} />
              <div className="absolute -bottom-2 -left-3 w-6 h-6 bg-secondary rounded-lg rotate-12 animate-float" style={{ animationDelay: '1s' }} />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <Badge className="mb-3 sm:mb-4 bg-accent text-accent-foreground border-2 border-foreground/20 text-xs sm:text-sm font-bold px-4 py-1.5 rounded-full shadow-cartoon hover-wiggle">
                <Sparkles className="w-3 h-3 mr-1" />
                Available for Opportunities
              </Badge>
            </div>
            
            <h1 className="animate-fade-up text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-heading font-bold mb-3 sm:mb-4" style={{ animationDelay: '0.2s' }}>
              <span className="text-foreground">Hi, I'm </span>
              <span className="gradient-text">Semir!</span>
            </h1>
            
            <div className="animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <p className="text-lg sm:text-xl md:text-2xl text-foreground mb-4 sm:mb-6 font-heading font-semibold inline-flex items-center gap-2 flex-wrap justify-center lg:justify-start">
                <span className="bg-primary/20 px-3 py-1 rounded-full">🔍 QA Engineer</span>
                <span className="bg-secondary/20 px-3 py-1 rounded-full">🛡️ Security Tester</span>
              </p>
            </div>
            
            <p className="animate-fade-up text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed px-2 sm:px-0" style={{ animationDelay: '0.4s' }}>
              I break things (professionally!) with penetration testing, security assessment, and test automation. 4+ years of making software bulletproof! 💪
            </p>

            {/* Contact Info - Fun pill style */}
            <div className="animate-fade-up flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-2 sm:gap-3 mb-6 sm:mb-8 text-xs sm:text-sm" style={{ animationDelay: '0.5s' }}>
              <a href="mailto:semirfsk@gmail.com" className="flex items-center justify-center gap-2 bg-card border-2 border-foreground/10 rounded-full px-4 py-2 hover:border-primary hover:bg-primary/10 transition-all shadow-sm hover-bounce">
                <Mail size={14} className="text-primary" />
                <span className="text-foreground font-medium">semirfsk@gmail.com</span>
              </a>
              <a href="https://linkedin.com/in/semir-kahvedžić-469482238" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-card border-2 border-foreground/10 rounded-full px-4 py-2 hover:border-primary hover:bg-primary/10 transition-all shadow-sm hover-bounce">
                <Linkedin size={14} className="text-primary" />
                <span className="text-foreground font-medium">LinkedIn</span>
              </a>
              <div className="flex items-center justify-center gap-2 bg-card border-2 border-foreground/10 rounded-full px-4 py-2 shadow-sm">
                <MapPin size={14} className="text-secondary" />
                <span className="text-foreground font-medium">Sarajevo, Bosnia</span>
              </div>
            </div>

            {/* Action Buttons - Cartoon style */}
            <div className="animate-fade-up flex flex-col sm:flex-row gap-3 justify-center lg:justify-start" style={{ animationDelay: '0.6s' }}>
              <Button 
                size="lg" 
                onClick={() => scrollToSection('contact')} 
                className="font-heading font-bold w-full sm:w-auto text-base rounded-full border-2 border-foreground/20 shadow-cartoon hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                ✉️ Get In Touch
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => scrollToSection('experience')} 
                className="font-heading font-bold w-full sm:w-auto text-base rounded-full border-2 border-foreground/20 bg-card shadow-cartoon hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                👀 View Experience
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
            className="text-primary hover:text-primary/80 hover:bg-primary/10 rounded-full animate-bounce border-2 border-primary/30"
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
