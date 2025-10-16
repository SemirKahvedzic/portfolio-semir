import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, Github, Linkedin, Mail, MapPin, Instagram } from "lucide-react";
import HeroAnimatedBackground from "@/components/HeroAnimatedBackground";
const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-hero relative overflow-hidden">
      {/* Hero-specific animated background */}
      <HeroAnimatedBackground />
      
      {/* Original animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="container mx-auto px-6 z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Profile Image */}
          <div className="flex-shrink-0 mt-16 sm:mt-8 lg:mt-0">
            <div className="relative">
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full overflow-hidden shadow-elegant border-4 border-glass">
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
            <Badge className="mb-4 bg-green-500/20 text-green-400 border border-green-400/30 animate-pulse shadow-[0_0_20px_rgba(34,197,94,0.3)]">
              ✨ Available for Opportunities
            </Badge>
            
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 text-foreground animate-fade-in hover:scale-105 transition-all duration-500 cursor-default relative">
              <span className="relative z-10 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent hover:drop-shadow-[0_0_20px_rgba(96,165,250,0.6)] transition-all duration-300">
                Semir Kahvedzic
              </span>
            </h1>
            
            <h2 className="text-xl lg:text-2xl text-muted-foreground mb-6">
              Software Quality Assurance Engineer
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl leading-relaxed">
              Specialized in ensuring software reliability and performance through comprehensive testing methodologies. 
              Expert in security testing, automation, and collaborating with development teams to deliver high-quality products.
            </p>

            {/* Contact Info */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>semirfsk@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} />
                <span>Sarajevo, Bosnia</span>
              </div>
              <a href="https://linkedin.com/in/semir-kahvedžić-469482238" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-smooth">
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
              <a href="https://www.instagram.com/semirkhv/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-smooth">
                <Instagram size={16} />
                <span>Instagram</span>
              </a>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button variant="hero" size="lg" onClick={() => scrollToSection('contact')}>
                Get In Touch
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection('experience')}>
                View Experience
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center lg:justify-start mt-2.5 mb-2.5">
              <Button variant="ghost" size="icon" className="hover:text-primary transition-smooth" asChild>
                <a href="https://linkedin.com/in/semir-kahvedžić-469482238" target="_blank" rel="noopener noreferrer" aria-label="Visit LinkedIn profile">
                  <Linkedin size={20} />
                </a>
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary transition-smooth" asChild>
                <a href="mailto:semirfsk@gmail.com" aria-label="Send email">
                  <Mail size={20} />
                </a>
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