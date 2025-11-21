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
              {christmasEnabled && (
                <>
                  {/* Frosted glow effect */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400/20 via-cyan-300/20 to-white/20 blur-2xl animate-pulse"></div>
                  
                  {/* Snow sparkles */}
                  <div className="absolute -top-2 -left-2 w-3 h-3 bg-white rounded-full animate-ping opacity-75"></div>
                  <div className="absolute top-10 -right-3 w-2 h-2 bg-cyan-300 rounded-full animate-ping opacity-75 delay-100"></div>
                  <div className="absolute -bottom-3 left-10 w-2 h-2 bg-blue-200 rounded-full animate-ping opacity-75 delay-200"></div>
                  <div className="absolute bottom-20 -left-4 w-3 h-3 bg-white rounded-full animate-ping opacity-75 delay-300"></div>
                  <div className="absolute top-1/3 -right-2 w-2 h-2 bg-cyan-200 rounded-full animate-ping opacity-75 delay-500"></div>
                </>
              )}
              
              <div className={`w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden relative ${
                christmasEnabled 
                  ? 'shadow-[0_0_50px_rgba(59,130,246,0.5),0_0_100px_rgba(147,197,253,0.3)] border-4 border-white/30 backdrop-blur-sm' 
                  : 'shadow-elegant border-4 border-border'
              }`}>
                {christmasEnabled && (
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-cyan-400/10 pointer-events-none"></div>
                )}
                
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