import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowDown, Mail, Linkedin, MapPin, Briefcase, TestTube, FileText } from "lucide-react";
import { Link } from "react-router-dom";
import MemphisShapes from "@/components/MemphisShapes";
const profileHero = "/profile-hero-optimized.webp";
import { useTypewriter } from "@/hooks/useTypewriter";

const ROLES = ["🔍 QA Engineer", "🛡️ Security Tester", "🤖 Automation Expert", "🐛 Bug Hunter"];

const Hero = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const typedRole = useTypewriter(ROLES, 75, 2200);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    // Offset the fixed nav (h-14 mobile / h-16 desktop) so the section lands below it
    const navOffset = window.matchMedia("(min-width: 640px)").matches ? 64 : 56;
    const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
    window.scrollTo({ top, behavior: "smooth" });
    window.history.replaceState(null, "", `#${sectionId}`);
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Subtle floating dots */}
      <MemphisShapes />

      <div className="container mx-auto px-4 sm:px-6 z-10 pt-20 pb-8 sm:pt-24 sm:pb-12">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-20">

          {/* ── Profile image with aurora glow ring ── */}
          <div className="flex-shrink-0 animate-fade-up">
            <div className="relative">
              {/* Violet→cyan glow ring */}
              <div className="absolute -inset-[3px] rounded-2xl sm:rounded-3xl opacity-70 blur-md"
                style={{ background: "linear-gradient(135deg, #8B5CF6, #06B6D4)" }} />
              {/* Second ring for depth */}
              <div className="absolute -inset-[6px] rounded-2xl sm:rounded-3xl opacity-30 blur-xl"
                style={{ background: "linear-gradient(135deg, #8B5CF6, #06B6D4)" }} />

              <div
                className="relative w-36 h-36 sm:w-48 sm:h-48 md:w-60 md:h-60 lg:w-72 lg:h-72 cursor-pointer"
                style={{ perspective: "800px" }}
                onClick={() => setIsFlipped(!isFlipped)}
              >
                <div
                  className="relative w-full h-full transition-transform duration-700 ease-in-out"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  {/* Front — Photo */}
                  <div
                    className="absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <img
                      src={profileHero}
                      alt="Semir Kahvedzic - QA Engineer"
                      className="w-full h-full object-cover"
                      width="288"
                      height="288"
                      loading="eager"
                      fetchPriority="high"
                    />
                  </div>
                  {/* Back — Fun message */}
                  <div
                    className="absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden border border-white/15 card-cartoon flex flex-col items-center justify-center p-4 text-center"
                    style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
                  >
                    <span className="text-4xl lg:text-5xl mb-3">💥</span>
                    <p className="font-heading font-bold text-sm sm:text-base lg:text-lg leading-tight text-white">
                      I break things<br />
                      <span style={{ color: "#a78bfa" }}>professionally!</span>
                    </p>
                    <span className="text-xs mt-2" style={{ color: "rgba(255,255,255,0.55)" }}>click to flip back</span>
                  </div>
                </div>
              </div>

              {/* Floating accent orbs */}
              <div className="absolute -top-3 -right-3 w-5 h-5 rounded-full animate-float hidden sm:block"
                style={{ background: "#8B5CF6", opacity: 0.8, animationDelay: "0.5s" }} />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 rounded-full animate-float hidden sm:block"
                style={{ background: "#06B6D4", opacity: 0.7, animationDelay: "1.3s" }} />
            </div>
          </div>

          {/* ── Text content ── */}
          <div className="flex-1 text-center lg:text-left">

            {/* Name */}
            <h1
              className="animate-fade-up font-heading font-bold mb-3 sm:mb-5 leading-[1.05] tracking-tight"
              style={{
                fontSize: "clamp(2.2rem, 6vw, 4.5rem)",
                animationDelay: "0.15s",
              }}
            >
              <span className="text-foreground/90">Hi, I'm </span>
              <span className="gradient-text">Semir!</span>
            </h1>

            {/* Typewriter role */}
            <div className="animate-fade-up mb-4 sm:mb-6" style={{ animationDelay: "0.3s" }}>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm sm:text-base font-heading font-semibold"
                style={{
                  background: "rgba(168,85,247,0.12)",
                  border: "1px solid rgba(168,85,247,0.35)",
                  backdropFilter: "blur(8px)",
                  minWidth: "clamp(160px, 50vw, 210px)",
                }}
              >
                {typedRole}
                <span className="inline-block w-[2px] h-4 sm:h-5 rounded-full animate-blink"
                  style={{ background: "#a855f7" }} />
              </span>
            </div>

            {/* Description */}
            <p
              className="animate-fade-up text-sm sm:text-base text-muted-foreground mb-4 sm:mb-5 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              style={{ animationDelay: "0.4s" }}
            >
              QA Engineer based in Sarajevo - available for freelance QA testing and full-time roles.
              Specialising in penetration testing, security assessment, and test automation.
              4+ years of making software bulletproof. 💪
            </p>

            {/* Quick links */}
            <div
              className="animate-fade-up flex flex-wrap justify-center lg:justify-start gap-2 mb-4 sm:mb-5"
              style={{ animationDelay: "0.45s" }}
            >
              {[
                { to: "/qa-testing-sarajevo", icon: <TestTube size={13} />, label: "QA Testing Services", color: "primary" },
                { to: "/qa-engineer-sarajevo", icon: <Briefcase size={13} />, label: "Hire QA Engineer", color: "accent" },
                { href: "https://semir-cv.netlify.app/", icon: <FileText size={13} />, label: "View CV", color: "secondary" },
              ].map((link) =>
                link.href ? (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground transition-all hover:scale-105"
                    style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", backdropFilter: "blur(8px)" }}
                  >
                    <span className="text-secondary">{link.icon}</span>
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    to={link.to!}
                    className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs sm:text-sm font-medium text-foreground transition-all hover:scale-105"
                    style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", backdropFilter: "blur(8px)" }}
                  >
                    <span className="text-primary">{link.icon}</span>
                    {link.label}
                  </Link>
                )
              )}
            </div>

            {/* Contact pills */}
            <div
              className="animate-fade-up flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-2 mb-6 sm:mb-8 text-xs sm:text-sm"
              style={{ animationDelay: "0.5s" }}
            >
              <a
                href="mailto:semirfsk@gmail.com"
                className="flex items-center justify-center gap-2 rounded-full px-3 sm:px-4 py-2 transition-all hover:scale-105"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }}
              >
                <Mail size={13} className="text-primary flex-shrink-0" />
                <span className="text-foreground/80 font-medium">semirfsk@gmail.com</span>
              </a>
              <a
                href="https://linkedin.com/in/semir-kahvedžić-469482238"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full px-3 sm:px-4 py-2 transition-all hover:scale-105"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", backdropFilter: "blur(8px)" }}
              >
                <Linkedin size={13} className="text-secondary flex-shrink-0" />
                <span className="text-foreground/80 font-medium">LinkedIn</span>
              </a>
              <div
                className="flex items-center justify-center gap-2 rounded-full px-3 sm:px-4 py-2"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <MapPin size={13} className="text-accent flex-shrink-0" />
                <span className="text-foreground/70 font-medium">Sarajevo, Bosnia</span>
              </div>
            </div>

            {/* CTA buttons */}
            <div
              className="animate-fade-up flex flex-col sm:flex-row gap-3 justify-center lg:justify-start"
              style={{ animationDelay: "0.6s" }}
            >
              <Button
                size="lg"
                onClick={() => scrollToSection("contact")}
                className="font-heading font-semibold w-full sm:w-auto h-12 rounded-full hover:-translate-y-1 transition-all"
                style={{
                  background: "linear-gradient(135deg, #9333ea, #06b6d4)",
                  border: "none",
                  boxShadow: "0 0 24px rgba(147,51,234,0.4), 0 0 48px rgba(6,182,212,0.15)",
                }}
              >
                ✉️ Get In Touch
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("experience")}
                className="font-heading font-semibold w-full sm:w-auto h-12 rounded-full hover:-translate-y-1 transition-all"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  border: "1px solid rgba(255,255,255,0.15)",
                  backdropFilter: "blur(12px)",
                }}
              >
                👀 View Experience
              </Button>
            </div>
          </div>
        </div>

        {/* ── Stats row ── */}
        <div
          className="animate-fade-up grid grid-cols-3 gap-3 sm:gap-4 mt-12 sm:mt-16"
          style={{ animationDelay: "0.8s" }}
        >
          {[
            { value: "4+", label: "Years Experience" },
            { value: "6", label: "Certifications" },
            { value: "11+", label: "Blog Articles" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center py-4 px-3 rounded-xl transition-all hover:scale-105"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.08)",
                backdropFilter: "blur(12px)",
              }}
            >
              <div className="text-2xl sm:text-3xl font-heading font-bold gradient-text">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* ── Scroll indicator ── */}
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden lg:block animate-fade-in"
          style={{ animationDelay: "1.2s" }}
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={() => scrollToSection("projects")}
            className="rounded-full animate-bounce hover:bg-primary/10"
            style={{ border: "1px solid rgba(168,85,247,0.3)", color: "#a855f7" }}
            aria-label="Scroll down"
          >
            <ArrowDown size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
