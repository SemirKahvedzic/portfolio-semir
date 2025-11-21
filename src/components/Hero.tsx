import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, Github, Linkedin, Mail, MapPin } from "lucide-react";
import HeroAnimatedBackground from "@/components/HeroAnimatedBackground";

interface HeroProps {
  christmasEnabled: boolean;
}

const Hero = ({ christmasEnabled }: HeroProps) => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth'
    });
  };
    return <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden pb-16 sm:pb-20">
      {/* Hero-specific animated background - sides only */}
      <HeroAnimatedBackground />
      
      {/* Cyber grid overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-glow/20 rounded-full blur-3xl animate-float-ultra-slow"></div>
      </div>
      
      <div className="container mx-auto px-6 z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Profile Image */}
          <div className="flex-shrink-0 mt-16 sm:mt-8 lg:mt-0">
            <div className="relative">
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden shadow-elegant border-4 border-border relative">
                <img 
                  src="/profile-hero-optimized.webp" 
                  alt="Semir Kahvedzic - QA Engineer" 
                  className="w-full h-full object-cover" 
                  width="320" 
                  height="320" 
                  title="Semir Kahvedzic - Quality Assurance Engineer Profile Photo" 
                  loading="eager" 
                  fetchPriority="high" 
                />
                
                {/* Snow accumulation effect */}
                {christmasEnabled && (
                  <>
                    {/* Top snow cap */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-16 pointer-events-none animate-snow-accumulate">
                      <svg viewBox="0 0 200 50" className="w-full h-full drop-shadow-[0_2px_8px_rgba(255,255,255,0.8)]">
                        <path d="M 0,25 Q 20,15 40,20 T 80,18 T 120,22 T 160,18 T 200,25 L 200,50 Q 180,45 160,48 T 120,50 T 80,48 T 40,50 T 0,48 Z" 
                          fill="white" opacity="0.95"/>
                        <path d="M 0,28 Q 25,20 50,25 T 100,23 T 150,26 T 200,28 L 200,50 Q 175,47 150,50 T 100,50 T 50,48 T 0,50 Z" 
                          fill="white" opacity="0.85"/>
                      </svg>
                    </div>
                    
                    {/* Left side snow */}
                    <div className="absolute top-12 left-0 w-12 h-24 pointer-events-none animate-snow-accumulate-delayed">
                      <svg viewBox="0 0 40 80" className="w-full h-full drop-shadow-[0_2px_8px_rgba(255,255,255,0.6)]">
                        <path d="M 0,0 Q 15,10 20,25 T 15,50 T 10,80 L 0,80 Z" 
                          fill="white" opacity="0.9"/>
                      </svg>
                    </div>
                    
                    {/* Right side snow */}
                    <div className="absolute top-12 right-0 w-12 h-24 pointer-events-none animate-snow-accumulate-delayed">
                      <svg viewBox="0 0 40 80" className="w-full h-full drop-shadow-[0_2px_8px_rgba(255,255,255,0.6)]">
                        <path d="M 40,0 Q 25,10 20,25 T 25,50 T 30,80 L 40,80 Z" 
                          fill="white" opacity="0.9"/>
                      </svg>
                    </div>
                    
                    {/* Small snow chunks */}
                    <div className="absolute top-8 left-1/4 w-4 h-4 rounded-full bg-white/90 drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)] animate-snow-accumulate" style={{ animationDelay: '0.5s' }}></div>
                    <div className="absolute top-6 right-1/4 w-3 h-3 rounded-full bg-white/85 drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)] animate-snow-accumulate" style={{ animationDelay: '1s' }}></div>
                    <div className="absolute top-12 left-1/3 w-3 h-3 rounded-full bg-white/80 drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)] animate-snow-accumulate" style={{ animationDelay: '1.5s' }}></div>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 text-center lg:text-left">
            <Badge className="mb-4 bg-green-500/20 text-green-400 border border-green-400/30 animate-pulse shadow-[0_0_20px_rgba(34,197,94,0.3)] cursor-default hover:bg-green-500/20">
              ✨ Available for Opportunities
            </Badge>
            
            <h1 className="text-4xl lg:text-6xl font-heading font-bold mb-6">
              <span className="text-foreground drop-shadow-[0_0_10px_rgba(0,212,255,0.3)] hover:drop-shadow-[0_0_25px_rgba(0,212,255,0.7)] hover:text-primary transition-all duration-300 cursor-pointer">
                Semir Kahvedzic
              </span>
              <span className="block text-xl lg:text-2xl text-muted-foreground mt-2 font-normal">
                Software Quality Assurance Engineer
              </span>
            </h1>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Specialized in ensuring software reliability and performance through comprehensive testing methodologies. 
              Expert in security testing, automation, and collaborating with development teams to deliver high-quality products.
            </p>

            {/* Contact Info */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8 text-sm text-muted-foreground">
              <a href="mailto:semirfsk@gmail.com" className="flex items-center gap-2 hover:text-primary transition-smooth">
                <Mail size={16} />
                <span>semirfsk@gmail.com</span>
              </a>
              <a href="https://linkedin.com/in/semir-kahvedžić-469482238" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-smooth">
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Sarajevo, Bosnia</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button variant="hero" size="lg" onClick={() => scrollToSection('contact')}>
                Get In Touch
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection('experience')}>
                View Experience
              </Button>
            </div>

          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden lg:block">
          <Button variant="ghost" size="icon" onClick={() => scrollToSection('skills')} className="text-muted-foreground hover:text-primary" aria-label="Scroll to skills section">
            <ArrowDown size={24} />
          </Button>
        </div>
      </div>
    </section>;
};
export default Hero;