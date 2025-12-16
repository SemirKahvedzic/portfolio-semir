import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Menu, X, Snowflake } from "lucide-react";
import { Link } from "react-router-dom";

interface NavigationProps {
  christmasEnabled: boolean;
  onToggleChristmas: (enabled: boolean) => void;
}

const Navigation = ({ christmasEnabled, onToggleChristmas }: NavigationProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          
          // Detect active section
          const sections = ['hero', 'skills', 'experience', 'certifications', 'contact'];
          const scrollPosition = window.scrollY + window.innerHeight / 2; // Center of viewport
          
          // Check if we're near the bottom of the page
          const isNearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 50;
          
          if (isNearBottom) {
            setActiveSection('contact');
          } else {
            for (let i = sections.length - 1; i >= 0; i--) {
              const sectionId = sections[i];
              const section = document.getElementById(sectionId);
              if (section) {
                const { offsetTop } = section;
                if (scrollPosition >= offsetTop) {
                  setActiveSection(sectionId);
                  break;
                }
              }
            }
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: "Home", id: "hero" },
    { label: "Skills", id: "skills" },
    { label: "Experience", id: "experience" },
    { label: "Certifications", id: "certifications" },
    { label: "Contact", id: "contact" }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 font-nav md:transition-all md:duration-300 ${
      isScrolled 
        ? `md:bg-glass md:backdrop-blur-glass md:shadow-card ${!christmasEnabled ? 'md:border-b md:border-glass' : ''}` 
        : 'bg-transparent'
    } ${isMobileMenuOpen ? 'bg-glass backdrop-blur-xl shadow-card md:bg-transparent md:backdrop-blur-0 md:shadow-none' : ''}`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Profile Image - Desktop only, shows when scrolled */}
          <div className={`hidden md:flex items-center mr-4 transition-all duration-500 ${
            isScrolled ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}>
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary/50 shadow-lg">
              <img 
                src="/profile-hero-optimized.webp" 
                alt="Semir Kahvedzic - QA Engineer" 
                className="w-full h-full object-cover"
                width="40"
                height="40"
                loading="lazy"
              />
            </div>
          </div>

          {/* Desktop Navigation - Left Side */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => scrollToSection(item.id)}
                className={`hover:bg-transparent hover:drop-shadow-[0_0_15px_rgba(0,212,255,0.5)] transition-all duration-300 ${
                  activeSection === item.id 
                    ? 'text-primary hover:text-primary drop-shadow-[0_0_15px_rgba(0,212,255,0.5)]' 
                    : 'text-foreground hover:text-primary'
                }`}
              >
                {item.label}
              </Button>
            ))}
          </div>

          {/* Christmas Toggle & CTA - Far Right */}
          <div className="hidden md:flex items-center gap-4 flex-shrink-0">
            <div className="flex items-center gap-2">
              <Snowflake size={16} className={christmasEnabled ? "text-primary" : "text-muted-foreground"} />
              <Switch 
                checked={christmasEnabled} 
                onCheckedChange={onToggleChristmas}
                aria-label="Toggle winter effects"
              />
            </div>
            <a 
              href="https://cal.com/semir-kahvedzic-kmfakz" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="default">
                Book Meeting
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button - Only visible on mobile */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-foreground ml-auto hover:bg-primary/20 hover:text-primary border border-primary/50 hover:border-primary"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-glass backdrop-blur-xl border-t border-glass">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <div className="flex items-center justify-between px-4 py-3">
                <div className="flex items-center gap-2">
                  <Snowflake size={16} className={christmasEnabled ? "text-primary" : "text-muted-foreground"} />
                  <span className="text-sm text-foreground">Winter Effects</span>
                </div>
                <Switch 
                  checked={christmasEnabled} 
                  onCheckedChange={onToggleChristmas}
                  aria-label="Toggle winter effects"
                />
              </div>
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left justify-start hover:bg-transparent hover:drop-shadow-[0_0_15px_rgba(0,212,255,0.5)] transition-all duration-300 ${
                    activeSection === item.id 
                      ? 'text-primary hover:text-primary drop-shadow-[0_0_15px_rgba(0,212,255,0.5)]' 
                      : 'text-foreground hover:text-primary'
                  }`}
                >
                  {item.label}
                </Button>
              ))}
              <a 
                href="https://cal.com/semir-kahvedzic-kmfakz" 
                target="_blank" 
                rel="noopener noreferrer"
                className="block"
              >
                <Button
                  variant="default"
                  className="w-full text-left justify-start"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Book Meeting
                </Button>
              </a>
            </div>
          </div>
        )}
      </div>
      
      {/* Ice effects on bottom of navigation - Hidden on mobile */}
      {christmasEnabled && isScrolled && (
        <div className="hidden md:block absolute bottom-0 left-0 right-0 h-4 pointer-events-none overflow-hidden">
          <svg viewBox="0 0 1200 20" className="w-full h-full" preserveAspectRatio="none">
            {/* Icicles with shimmer */}
            <path d="M 0,0 L 15,15 L 30,0 M 50,0 L 60,12 L 70,0 M 100,0 L 115,18 L 130,0 M 160,0 L 170,10 L 180,0 M 210,0 L 225,16 L 240,0 M 270,0 L 280,8 L 290,0 M 320,0 L 335,14 L 350,0 M 380,0 L 390,11 L 400,0 M 430,0 L 445,17 L 460,0 M 490,0 L 500,9 L 510,0 M 540,0 L 555,15 L 570,0 M 600,0 L 610,13 L 620,0 M 650,0 L 665,19 L 680,0 M 710,0 L 720,10 L 730,0 M 760,0 L 775,16 L 790,0 M 820,0 L 830,8 L 840,0 M 870,0 L 885,14 L 900,0 M 930,0 L 940,12 L 950,0 M 980,0 L 995,18 L 1010,0 M 1040,0 L 1050,11 L 1060,0 M 1090,0 L 1105,15 L 1120,0 M 1150,0 L 1160,9 L 1170,0" 
              fill="none" 
              stroke="rgba(147, 197, 253, 0.6)" 
              strokeWidth="2"
              className="animate-ice-shimmer drop-shadow-[0_2px_8px_rgba(147,197,253,0.8)]"
            />
            {/* Ice base with shimmer */}
            <path d="M 0,0 Q 25,3 50,1 T 100,2 T 150,1 T 200,3 T 250,1 T 300,2 T 350,1 T 400,3 T 450,1 T 500,2 T 550,1 T 600,3 T 650,1 T 700,2 T 750,1 T 800,3 T 850,1 T 900,2 T 950,1 T 1000,3 T 1050,1 T 1100,2 T 1150,1 T 1200,2 L 1200,5 L 0,5 Z" 
              fill="rgba(191, 219, 254, 0.4)"
              className="animate-ice-shimmer drop-shadow-[0_2px_6px_rgba(191,219,254,0.6)]"
              style={{ animationDelay: '1s' }}
            />
            {/* Sparkle glints */}
            <circle cx="115" cy="9" r="2" fill="white" className="animate-ice-glint" style={{ animationDelay: '0.5s' }} />
            <circle cx="335" cy="7" r="1.5" fill="white" className="animate-ice-glint" style={{ animationDelay: '1.5s' }} />
            <circle cx="555" cy="8" r="2" fill="white" className="animate-ice-glint" style={{ animationDelay: '2.5s' }} />
            <circle cx="775" cy="8" r="1.5" fill="white" className="animate-ice-glint" style={{ animationDelay: '3s' }} />
            <circle cx="995" cy="9" r="2" fill="white" className="animate-ice-glint" style={{ animationDelay: '1s' }} />
          </svg>
        </div>
      )}
    </nav>
  );
};

export default Navigation;