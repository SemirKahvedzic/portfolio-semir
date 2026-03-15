import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, Mail, Linkedin, MapPin, Sparkles, Briefcase, TestTube, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import MemphisShapes from "@/components/MemphisShapes";
import profileHero from "@/assets/profile-hero-320.webp";
const Hero = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-pattern">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Memphis floating shapes */}
      <MemphisShapes />
      
      <div className="container mx-auto px-4 sm:px-6 z-10 pt-20 pb-8 sm:pt-24 sm:pb-12 md:pt-20 md:pb-8">
        <div className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-16">
          {/* Profile Image - Cartoon box style */}
          <div className="flex-shrink-0 animate-fade-up">
            <div className="relative">
              {/* Fun offset shadow box */}
              <div className="absolute inset-0 bg-primary rounded-2xl sm:rounded-3xl translate-x-2 translate-y-2 sm:translate-x-3 sm:translate-y-3" />
              <div 
                className="relative w-32 h-32 sm:w-44 sm:h-44 md:w-56 md:h-56 lg:w-72 lg:h-72 cursor-pointer"
                style={{ perspective: '800px' }}
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <div 
                  className="relative w-full h-full transition-transform duration-700 ease-in-out"
                  style={{ 
                    transformStyle: 'preserve-3d',
                    transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)'
                  }}
                >
                  {/* Front - Photo */}
                  <div 
                    className="absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden border-3 sm:border-4 border-foreground/20 bg-card"
                    style={{ backfaceVisibility: 'hidden' }}
                  >
                    <img src={profileHero} alt="Semir Kahvedzic - QA Engineer" className="w-full h-full object-cover" width="288" height="288" loading="eager" fetchPriority="high" />
                  </div>
                  {/* Back - Fun message */}
                  <div 
                    className="absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden border-3 sm:border-4 border-foreground/20 bg-card flex flex-col items-center justify-center p-3 sm:p-4 text-center"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    <span className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-1 sm:mb-2">💥</span>
                    <p className="font-heading font-bold text-xs sm:text-sm md:text-base lg:text-lg leading-tight gradient-text">
                      I break things<br />professionally!
                    </p>
                    <span className="text-muted-foreground text-[10px] sm:text-xs mt-1">click to flip back</span>
                  </div>
                </div>
              </div>
              {/* Decorative shapes - hidden on mobile */}
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-6 h-6 sm:w-8 sm:h-8 bg-accent rounded-full animate-float hidden sm:block" style={{
              animationDelay: '0.5s'
            }} />
              <div className="absolute -bottom-1 -left-2 sm:-bottom-2 sm:-left-3 w-4 h-4 sm:w-6 sm:h-6 bg-secondary rounded-lg rotate-12 animate-float hidden sm:block" style={{
              animationDelay: '1s'
            }} />
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <div className="animate-fade-up" style={{
            animationDelay: '0.1s'
          }}>
              
            </div>
            
            <h1 className="animate-fade-up text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-bold mb-2 sm:mb-4" style={{
            animationDelay: '0.2s'
          }}>
              <span className="text-foreground">Hi, I'm </span>
              <span className="gradient-text">Semir!</span>
            </h1>
            
            <div className="animate-fade-up" style={{
            animationDelay: '0.3s'
          }}>
              <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-foreground mb-3 sm:mb-6 font-heading font-semibold inline-flex items-center gap-1.5 sm:gap-2 flex-wrap justify-center lg:justify-start">
                <span className="bg-primary/20 px-2 sm:px-3 py-1 rounded-full text-sm sm:text-base md:text-lg">🔍 QA Engineer</span>
                <span className="bg-secondary/20 px-2 sm:px-3 py-1 rounded-full text-sm sm:text-base md:text-lg">🛡️ Security Tester</span>
              </p>
            </div>
            
            <p className="animate-fade-up text-xs sm:text-sm md:text-base text-muted-foreground mb-2 sm:mb-4 max-w-xl mx-auto lg:mx-0 leading-relaxed" style={{
            animationDelay: '0.4s'
          }}>
              QA Engineer based in Sarajevo, available for freelance QA testing and full-time roles. 
              I break things (professionally!) with penetration testing, security assessment, and test automation. 4+ years of making software bulletproof! 💪
            </p>

            {/* Quick Links to SEO Pages */}
            <div className="animate-fade-up flex flex-wrap justify-center lg:justify-start gap-2 mb-4 sm:mb-6" style={{
            animationDelay: '0.45s'
          }}>
              <Link to="/qa-testing-sarajevo" className="flex items-center gap-1.5 bg-primary/10 border-2 border-primary/20 rounded-full px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground hover:bg-primary/20 transition-all">
                <TestTube size={14} className="text-primary" />
                QA Testing Services
              </Link>
              <Link to="/qa-engineer-sarajevo" className="flex items-center gap-1.5 bg-accent/20 border-2 border-accent/30 rounded-full px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground hover:bg-accent/30 transition-all">
                <Briefcase size={14} className="text-accent" />
                Hire QA Engineer
              </Link>
              <a href="https://semir-cv.netlify.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 bg-secondary/20 border-2 border-secondary/30 rounded-full px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground hover:bg-secondary/30 transition-all">
                <FileText size={14} className="text-secondary" />
                View CV
              </a>
            </div>

            {/* Contact Info - Fun pill style - Stack on mobile */}
            <div className="animate-fade-up flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-2 mb-5 sm:mb-8 text-xs sm:text-sm" style={{
            animationDelay: '0.5s'
          }}>
              <a href="mailto:semirfsk@gmail.com" className="flex items-center justify-center gap-2 bg-card border-2 border-foreground/10 rounded-full px-3 sm:px-4 py-2 hover:border-primary hover:bg-primary/10 transition-all shadow-sm">
                <Mail size={14} className="text-primary flex-shrink-0" />
                <span className="text-foreground font-medium truncate">semirfsk@gmail.com</span>
              </a>
              <a href="https://linkedin.com/in/semir-kahvedžić-469482238" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-card border-2 border-foreground/10 rounded-full px-3 sm:px-4 py-2 hover:border-primary hover:bg-primary/10 transition-all shadow-sm">
                <Linkedin size={14} className="text-primary flex-shrink-0" />
                <span className="text-foreground font-medium">LinkedIn</span>
              </a>
              <div className="flex items-center justify-center gap-2 bg-card border-2 border-foreground/10 rounded-full px-3 sm:px-4 py-2 shadow-sm">
                <MapPin size={14} className="text-secondary flex-shrink-0" />
                <span className="text-foreground font-medium">Sarajevo, Bosnia</span>
              </div>
            </div>

            {/* Action Buttons - Cartoon style */}
            <div className="animate-fade-up flex flex-col sm:flex-row gap-2 sm:gap-3 justify-center lg:justify-start" style={{
            animationDelay: '0.6s'
          }}>
              <Button size="lg" onClick={() => scrollToSection('contact')} className="font-heading font-bold w-full sm:w-auto text-sm sm:text-base h-11 sm:h-12 rounded-full border-2 border-foreground/20 shadow-cartoon hover:shadow-lg hover:-translate-y-1 transition-all">
                ✉️ Get In Touch
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection('experience')} className="font-heading font-bold w-full sm:w-auto text-sm sm:text-base h-11 sm:h-12 rounded-full border-2 border-foreground/20 bg-card shadow-cartoon hover:shadow-lg hover:-translate-y-1 transition-all">
                👀 View Experience
              </Button>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden lg:block animate-fade-in" style={{
        animationDelay: '1s'
      }}>
          <Button variant="ghost" size="icon" onClick={() => scrollToSection('skills')} className="text-primary hover:text-primary/80 hover:bg-primary/10 rounded-full animate-bounce border-2 border-primary/30" aria-label="Scroll to skills section">
            <ArrowDown size={24} />
          </Button>
        </div>
      </div>
    </section>;
};
export default Hero;