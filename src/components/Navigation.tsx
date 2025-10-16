import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 50);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-nav ${
      isScrolled 
        ? 'bg-glass backdrop-blur-glass border-b border-glass shadow-card' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Desktop Navigation - Left Side */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => scrollToSection(item.id)}
                className="text-foreground hover:bg-primary/10 transition-all duration-300"
              >
                <span className="hover:drop-shadow-[0_0_20px_rgba(0,212,255,0.7)] hover:text-primary transition-all duration-300">
                  {item.label}
                </span>
              </Button>
            ))}
          </div>

          {/* CTA - Far Right */}
          <div className="hidden md:block flex-shrink-0">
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

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-foreground"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-glass backdrop-blur-glass border-t border-glass">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  onClick={() => scrollToSection(item.id)}
                  className="w-full text-left justify-start text-foreground hover:bg-primary/10 transition-all duration-300"
                >
                  <span className="hover:drop-shadow-[0_0_20px_rgba(0,212,255,0.7)] hover:text-primary transition-all duration-300">
                    {item.label}
                  </span>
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
    </nav>
  );
};

export default Navigation;