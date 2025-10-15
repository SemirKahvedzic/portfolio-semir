import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === "/";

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

  const pageLinks = [
    { label: "Book Meeting", path: "/booking" }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-nav ${
      isScrolled 
        ? 'bg-glass backdrop-blur-glass border-b border-glass shadow-card' 
        : 'bg-transparent'
    }`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent hover:scale-105 transition-bounce"
          >
            Semir Kahvedzic
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {isHomePage ? (
              <>
                {navItems.map((item) => (
                  <Button
                    key={item.id}
                    variant="ghost"
                    onClick={() => scrollToSection(item.id)}
                    className="text-foreground hover:text-accent hover:bg-accent/10 transition-smooth"
                  >
                    {item.label}
                  </Button>
                ))}
                {pageLinks.map((link) => (
                  <Link key={link.path} to={link.path}>
                    <Button
                      variant="default"
                      className="ml-2"
                    >
                      {link.label}
                    </Button>
                  </Link>
                ))}
              </>
            ) : (
              <>
                <Link to="/">
                  <Button variant="ghost" className="text-foreground hover:text-accent hover:bg-accent/10 transition-smooth">
                    Home
                  </Button>
                </Link>
                {pageLinks.map((link) => (
                  <Link key={link.path} to={link.path}>
                    <Button
                      variant={location.pathname === link.path ? "default" : "ghost"}
                      className={location.pathname === link.path ? "" : "text-foreground hover:text-accent hover:bg-accent/10 transition-smooth"}
                    >
                      {link.label}
                    </Button>
                  </Link>
                ))}
              </>
            )}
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
              {isHomePage ? (
                <>
                  {navItems.map((item) => (
                    <Button
                      key={item.id}
                      variant="ghost"
                      onClick={() => scrollToSection(item.id)}
                      className="w-full text-left justify-start text-foreground hover:text-accent hover:bg-accent/10 transition-smooth"
                    >
                      {item.label}
                    </Button>
                  ))}
                  {pageLinks.map((link) => (
                    <Link key={link.path} to={link.path}>
                      <Button
                        variant="default"
                        className="w-full text-left justify-start"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Button>
                    </Link>
                  ))}
                </>
              ) : (
                <>
                  <Link to="/">
                    <Button 
                      variant="ghost" 
                      className="w-full text-left justify-start text-foreground hover:text-accent hover:bg-accent/10 transition-smooth"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Home
                    </Button>
                  </Link>
                  {pageLinks.map((link) => (
                    <Link key={link.path} to={link.path}>
                      <Button
                        variant={location.pathname === link.path ? "default" : "ghost"}
                        className={`w-full text-left justify-start ${location.pathname === link.path ? "" : "text-foreground hover:text-accent hover:bg-accent/10 transition-smooth"}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.label}
                      </Button>
                    </Link>
                  ))}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;