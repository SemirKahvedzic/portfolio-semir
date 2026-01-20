import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Sparkles } from "lucide-react";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          
          // Main sections only - certifications is a sub-section of experience
          const sections = ['hero', 'skills', 'experience', 'contact'];
          const scrollPosition = window.scrollY + 150; // Use a smaller offset for better detection
          const isNearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 50;
          
          if (isNearBottom) {
            setActiveSection('contact');
          } else {
            // Check sections from top to bottom, find the last one that's above scroll position
            let currentSection = 'hero';
            for (const sectionId of sections) {
              const section = document.getElementById(sectionId);
              if (section) {
                const { offsetTop } = section;
                if (scrollPosition >= offsetTop) {
                  currentSection = sectionId;
                }
              }
            }
            // Check if we're in the certifications sub-section
            const certSection = document.getElementById('certifications');
            if (certSection && scrollPosition >= certSection.offsetTop) {
              currentSection = 'certifications';
            }
            setActiveSection(currentSection);
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when scrolling
  useEffect(() => {
    if (isMobileMenuOpen) {
      const handleScroll = () => setIsMobileMenuOpen(false);
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [isMobileMenuOpen]);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const navItems = [
    { label: "🏠 Home", id: "hero" },
    { label: "⚡ Skills", id: "skills" },
    { label: "💼 Experience", id: "experience" },
    { label: "🏆 Certs", id: "certifications" },
    { label: "📬 Contact", id: "contact" }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled || isMobileMenuOpen
        ? 'bg-card/95 backdrop-blur-md border-b-2 border-foreground/10 shadow-md' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo / Name - Fun style */}
          <button 
            onClick={() => scrollToSection('hero')}
            className="font-heading font-bold text-xl text-foreground hover:text-primary transition-colors flex items-center gap-2"
          >
            <span className="bg-primary text-primary-foreground w-8 h-8 rounded-lg flex items-center justify-center shadow-cartoon text-sm">
              SK
            </span>
          </button>

          {/* Desktop Navigation - Pill style */}
          <div className="hidden md:flex items-center gap-1 bg-card/80 backdrop-blur-sm rounded-full p-1.5 border-2 border-foreground/10 shadow-sm">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-2 rounded-full text-sm font-heading font-semibold transition-all ${
                  activeSection === item.id 
                    ? 'bg-primary text-primary-foreground shadow-sm' 
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <div className="hidden md:block">
            <a 
              href="https://cal.com/semir-kahvedzic-kmfakz" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button className="font-heading font-bold rounded-full border-2 border-foreground/20 shadow-cartoon hover:shadow-lg hover:-translate-y-0.5 transition-all">
                <Sparkles className="w-4 h-4" />
                Book a Call
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-foreground h-10 w-10 rounded-xl border-2 border-foreground/10 bg-card"
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </Button>
        </div>

        {/* Mobile Navigation - Fun dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-card/95 backdrop-blur-md border-2 border-foreground/10 rounded-2xl my-2 p-3 shadow-lg animate-fade-up">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-xl font-heading font-semibold transition-all ${
                    activeSection === item.id 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-2 border-t-2 border-foreground/10 mt-2">
                <a 
                  href="https://cal.com/semir-kahvedzic-kmfakz" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button className="w-full font-heading font-bold rounded-xl" onClick={() => setIsMobileMenuOpen(false)}>
                    <Sparkles className="w-4 h-4" />
                    Book a Call
                  </Button>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
