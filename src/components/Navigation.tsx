import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Sparkles } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>("hero");
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === "/";

  // Scroll effect for navbar background (applies on ALL pages)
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
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active section tracking (only on homepage) + URL hash update
  useEffect(() => {
    if (!isHomePage) {
      setActiveSection(null);
      return;
    }

    let ticking = false;
    
    const handleSectionScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          // All sections in order from top to bottom
          const sections = ['hero', 'skills', 'experience', 'certifications', 'projects', 'contact'];
          const scrollPosition = window.scrollY + 100;
          const isNearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 50;
          
          let newSection: string;
          
          if (isNearBottom) {
            newSection = 'contact';
          } else {
            newSection = 'hero';
            
            for (const sectionId of sections) {
              const section = document.getElementById(sectionId);
              if (section) {
                const rect = section.getBoundingClientRect();
                const offsetTop = rect.top + window.scrollY;
                
                if (scrollPosition >= offsetTop) {
                  newSection = sectionId;
                }
              }
            }
          }
          
          setActiveSection(newSection);
          
          // Update URL hash without triggering scroll
          const currentHash = window.location.hash.replace('#', '');
          if (currentHash !== newSection) {
            window.history.replaceState(null, '', `#${newSection}`);
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleSectionScroll, { passive: true });
    handleSectionScroll();
    return () => window.removeEventListener('scroll', handleSectionScroll);
  }, [isHomePage]);

  // Close mobile menu when scrolling + toggle body class for hiding floating elements
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('mobile-menu-open');
      const handleScroll = () => setIsMobileMenuOpen(false);
      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => {
        document.body.classList.remove('mobile-menu-open');
        window.removeEventListener('scroll', handleScroll);
      };
    } else {
      document.body.classList.remove('mobile-menu-open');
    }
  }, [isMobileMenuOpen]);

  // Handle hash navigation when arriving from another page
  useEffect(() => {
    if (isHomePage && location.hash) {
      const sectionId = location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        setActiveSection(sectionId);
      }, 100);
    }
  }, [isHomePage, location.hash]);

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    
    if (!isHomePage) {
      navigate(`/#${sectionId}`);
    } else {
      setActiveSection(sectionId);
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navItems = [
    { label: "🏠 Home", id: "hero", type: "section" },
    { label: "💼 Experience", id: "experience", type: "section" },
    { label: "🏆 Certs", id: "certifications", type: "section" },
    { label: "🚀 Projects", id: "projects", type: "section" },
    { label: "📝 Blog", id: "/blog", type: "page" },
    { label: "🛠️ Services", id: "/qa-testing-sarajevo", type: "page" },
    { label: "👤 About", id: "/qa-engineer-sarajevo", type: "page" },
    { label: "📬 Contact", id: "contact", type: "section" }
  ];

  const handleNavClick = (item: { id: string; type: string }) => {
    setIsMobileMenuOpen(false);
    
    if (item.type === "page") {
      navigate(item.id);
    } else {
      if (!isHomePage) {
        navigate(`/#${item.id}`);
      } else {
        setActiveSection(item.id);
        document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const isNavActive = (item: { id: string; type: string }) => {
    if (item.type === "page") {
      return location.pathname === item.id;
    }
    return activeSection === item.id;
  };

  return (
    <>
      <nav aria-label="Main navigation" className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-card/95 backdrop-blur-md border-b-2 border-foreground/10 shadow-md' 
          : 'bg-transparent'
      }`}>
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Logo / Name - Fun style */}
            <button 
              onClick={() => handleNavClick({ id: "hero", type: "section" })}
              className="font-heading font-bold text-xl text-foreground hover:text-primary transition-colors flex items-center gap-2"
            >
              <span className="bg-primary text-primary-foreground w-8 h-8 rounded-lg flex items-center justify-center shadow-cartoon text-sm">
                SK
              </span>
            </button>

            {/* Desktop Navigation - Pill style */}
            <div className="hidden lg:flex items-center gap-1 bg-card/80 backdrop-blur-sm rounded-full p-1.5 border-2 border-foreground/10 shadow-sm">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={`px-3 xl:px-4 py-2 rounded-full text-sm font-heading font-semibold transition-all ${
                    isNavActive(item) 
                      ? 'bg-primary text-primary-foreground shadow-sm' 
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* CTA Button & Theme Toggle - Desktop */}
            <div className="hidden lg:flex items-center gap-2">
              <ThemeToggle />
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

            {/* Mobile/Tablet Controls */}
            <div className="flex items-center gap-2 lg:hidden">
              <ThemeToggle />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-foreground h-11 w-11 rounded-xl border-2 border-foreground/10 bg-card"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Fullscreen Mobile Navigation Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop with blur */}
          <div 
            className="absolute inset-0 bg-background/95 backdrop-blur-lg"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Menu content */}
          <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 animate-fade-in">
            <div className="flex flex-col items-center gap-2 sm:gap-3 w-full max-w-sm">
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={`w-full text-center px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-heading font-bold text-base sm:text-lg transition-all animate-fade-up ${
                    isNavActive(item) 
                      ? 'bg-primary text-primary-foreground shadow-cartoon' 
                      : 'text-foreground bg-card border-2 border-foreground/10'
                  }`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {item.label}
                </button>
              ))}
              
              <div className="w-full pt-3 sm:pt-4 mt-1 sm:mt-2 border-t-2 border-foreground/10 animate-fade-up" style={{ animationDelay: '250ms' }}>
                <a 
                  href="https://cal.com/semir-kahvedzic-kmfakz" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button 
                    className="w-full h-12 sm:h-14 font-heading font-bold text-base sm:text-lg rounded-xl sm:rounded-2xl shadow-cartoon" 
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                    Book a Call
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navigation;
