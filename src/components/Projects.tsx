import { useState, useEffect, useCallback, useRef } from "react";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import projectRoaringtonShowroom from "@/assets/project-roarington-showroom.webp";
import projectCodeEleven from "@/assets/project-code-eleven.webp";
import projectObsphera from "@/assets/project-obsphera.webp";
import projectAutoZuerich from "@/assets/project-auto-zuerich.webp";
import projectMiILa from "@/assets/project-mi-i-la.webp";
import projectM2indesign from "@/assets/project-m2indesign.webp";
import projectTimeoff from "@/assets/project-timeoff.webp";
import projectElleResidence from "@/assets/project-elle-residence.png.asset.json";

const projects = [
  {
    title: "ELLE Residence",
    description: "Luxury apartments website for a new residential collection in Sarajevo, featuring elegant visuals, multilingual content, and a smooth inquiry flow.",
    image: projectElleResidence.url,
    alt: "ELLE Residence - luxury apartments website in Sarajevo",
    link: "https://www.elle-residence.com/",
    company: "Personal"
  },
  {
    title: "TimeOff App",
    description: "White-label attendance and time-off platform for small-to-mid-sized teams. Branding, leave types, holidays, and work week adapt to one company at runtime.",
    image: projectTimeoff,
    alt: "TimeOff App - white-label attendance and time-off management platform",
    link: "https://people.roarington.com/",
    company: "Personal"
  },
  {
    title: "Code Eleven Studio",
    description: "A creative software studio building premium digital products with technical excellence and impeccable design.",
    image: projectCodeEleven,
    alt: "Code Eleven creative software studio - premium digital products and web development",
    link: "https://code-eleven.dev/",
    company: "Code Eleven"
  },
  {
    title: "Roarington Platform",
    description: "Testing immersive 3D digital showrooms featuring luxury automotive experiences with Digital Twin technology.",
    image: projectRoaringtonShowroom,
    alt: "Roarington 3D digital showroom platform - QA testing project by Semir Kahvedžić",
    link: "https://roarington.com/",
    company: "Roarington"
  },
  {
    title: "Mi-i-La Rent a Car",
    description: "Full website development and testing for a professional car rental service with booking system.",
    image: projectMiILa,
    alt: "Mi-i-La Rent a Car Sarajevo website - web development and QA testing project",
    link: "https://mi-i-la.ba/",
    company: "Personal"
  },
  {
    title: "m2indesign - Interior Designer",
    description: "Website development and testing for a professional interior design studio showcasing elegant projects.",
    image: projectM2indesign,
    alt: "m2indesign interior design studio Sarajevo - website development project",
    link: "https://m2indesign.com/",
    company: "Personal"
  },
  {
    title: "Auto Zürich Car Show",
    description: "QA testing for Switzerland's biggest automotive event platform with exhibitor management and visitor experiences.",
    image: projectAutoZuerich,
    alt: "Auto Zürich Car Show platform - QA testing for Switzerland automotive event",
    link: "https://auto-zuerich.ch/",
    company: "OVRLAY"
  },
  {
    title: "Obsphera AI Platform",
    description: "Quality assurance for an AI-powered spatial computing platform enabling next-gen augmented reality experiences.",
    image: projectObsphera,
    alt: "Obsphera AI spatial computing platform - QA testing for augmented reality",
    link: "https://www.obsphera.ai/",
    company: "OVRLAY"
  }
];

const Projects = () => {
  const [cardsPerView, setCardsPerView] = useState(2);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const transitionTimeoutRef = useRef<number | null>(null);
  const dragStartXRef = useRef(0);
  const dragOffsetRef = useRef(0);

  const maxIndex = Math.max(0, projects.length - cardsPerView);
  const totalDots = Math.ceil(projects.length / cardsPerView);
  const activeDot = Math.round(currentIndex / cardsPerView);
  const cardWidthPct = 100 / cardsPerView;
  const translateX = -(currentIndex * cardWidthPct);

  const clearTransitionTimeout = useCallback(() => {
    if (transitionTimeoutRef.current !== null) {
      window.clearTimeout(transitionTimeoutRef.current);
      transitionTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    const update = () => setCardsPerView(window.innerWidth >= 768 ? 2 : 1);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => () => clearTransitionTimeout(), [clearTransitionTimeout]);

  // Clamp index when cardsPerView changes
  useEffect(() => {
    const max = projects.length - cardsPerView;
    if (currentIndex > max) setCurrentIndex(Math.max(0, max));
  }, [cardsPerView, currentIndex]);

  const goTo = useCallback((targetIndex: number) => {
    if (isTransitioning) return;
    clearTransitionTimeout();
    setIsTransitioning(true);
    setCurrentIndex(targetIndex);
    transitionTimeoutRef.current = window.setTimeout(() => {
      setIsTransitioning(false);
      transitionTimeoutRef.current = null;
    }, 500);
  }, [clearTransitionTimeout, isTransitioning]);

  const prev = useCallback(() => goTo(Math.max(0, currentIndex - cardsPerView)), [cardsPerView, currentIndex, goTo]);
  const next = useCallback(() => goTo(Math.min(maxIndex, currentIndex + cardsPerView)), [cardsPerView, currentIndex, goTo, maxIndex]);

  const handlePointerDown = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (maxIndex === 0) return;
    // Don't hijack pointer events on interactive children (links, buttons)
    if ((event.target as HTMLElement).closest("a, button")) return;
    clearTransitionTimeout();
    setIsTransitioning(false);
    setIsDragging(true);
    dragStartXRef.current = event.clientX;
    dragOffsetRef.current = 0;
    setDragOffset(0);
    event.currentTarget.setPointerCapture(event.pointerId);
  }, [clearTransitionTimeout, maxIndex]);

  const handlePointerMove = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const delta = event.clientX - dragStartXRef.current;
    const clampedDelta = Math.max(-120, Math.min(120, delta));
    dragOffsetRef.current = clampedDelta;
    setDragOffset(clampedDelta);
  }, [isDragging]);

  const handlePointerEnd = useCallback(() => {
    if (!isDragging) return;
    const swipeThreshold = 56;
    const delta = dragOffsetRef.current;

    setIsDragging(false);
    dragOffsetRef.current = 0;
    setDragOffset(0);

    if (Math.abs(delta) < swipeThreshold) return;
    if (delta > 0) {
      prev();
      return;
    }
    next();
  }, [isDragging, next, prev]);

  return (
    <section id="projects" className="py-12 sm:py-16 md:py-20 lg:py-28 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-pattern opacity-20" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-bold mb-2 sm:mb-4 text-foreground">
              🚀 Projects
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-2xl mx-auto px-2">
              Some of the exciting projects I've worked on
            </p>
          </div>
        </ScrollReveal>

        {/* Slider */}
        <div className="max-w-5xl mx-auto">
          {/* padding lets the offset card shadow breathe; overflow-x clips the slide track */}
          <div className="overflow-x-hidden">
            <div className="pb-2 pr-1">
            <div
              className="cursor-grab touch-pan-y select-none active:cursor-grabbing"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              onPointerLeave={handlePointerEnd}
            >
            <div
              className="flex"
              style={{
                transform: `translate3d(calc(${translateX}% + ${dragOffset}px), 0, 0)`,
                transition: isDragging
                  ? "none"
                  : isTransitioning
                    ? "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)"
                    : "none",
              }}
            >
              {projects.map((project, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 px-2 sm:px-3 pb-1 flex"
                  style={{ width: `${cardWidthPct}%` }}
                >
                  <div className="relative group w-full flex flex-col">
                    {/* Offset shadow */}
                    <div className="absolute inset-0 bg-primary rounded-2xl translate-x-2 translate-y-2 transition-transform duration-300 group-hover:translate-x-3 group-hover:translate-y-3" />

                    {/* Card */}
                    <div className="relative bg-card border-2 border-foreground/15 rounded-2xl overflow-hidden flex flex-col flex-1 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                      {/* Image */}
                      <div className="relative aspect-video overflow-hidden border-b-2 border-foreground/10">
                        <img
                          src={project.image}
                          alt={project.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ring-1 ring-inset ring-foreground/5"
                          loading="lazy"
                          draggable={false}
                          width={600}
                          height={338}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-card/40 to-transparent" />
                        <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:py-1 bg-primary text-primary-foreground rounded-full">
                          {project.company}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="p-4 sm:p-5 md:p-6 flex-1 flex flex-col">
                        <h3 className="font-heading font-bold text-foreground text-base sm:text-lg md:text-xl mb-2 leading-tight">
                          {project.title}
                        </h3>
                        <p className="text-xs sm:text-sm md:text-base text-muted-foreground mb-4 sm:mb-5 flex-1 leading-relaxed">
                          {project.description}
                        </p>
                        <Button
                          variant="outline"
                          size="default"
                          className="w-full justify-center gap-2 text-sm sm:text-base border-2 border-foreground/20 dark:border-foreground/30 hover:border-primary hover:bg-primary/10 dark:hover:bg-primary/20 rounded-full py-2.5 dark:text-foreground"
                          asChild
                        >
                          <a href={project.link} target="_blank" rel="noopener noreferrer">
                            View Project <ExternalLink size={16} />
                          </a>
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            </div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-6 sm:mt-8">
            {/* Prev */}
            <button
              onClick={prev}
              disabled={currentIndex === 0}
              aria-label="Previous projects"
              className="w-10 h-10 rounded-full flex items-center justify-center border-2 border-foreground/20 text-foreground/60 transition-all duration-200 hover:border-primary hover:text-primary hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:border-foreground/20 disabled:hover:text-foreground/60"
            >
              <ChevronLeft size={18} />
            </button>

            {/* Dots */}
            <div className="flex items-center gap-1">
              {Array.from({ length: totalDots }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(Math.min(i * cardsPerView, maxIndex))}
                  aria-label={`Go to slide ${i + 1}`}
                  className="w-6 h-6 flex items-center justify-center group"
                >
                  <span
                    className={`block rounded-full transition-all duration-300 ${
                      i === activeDot
                        ? "w-6 h-2 bg-primary"
                        : "w-2 h-2 bg-foreground/25 group-hover:bg-foreground/50"
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Next */}
            <button
              onClick={next}
              disabled={currentIndex >= maxIndex}
              aria-label="Next projects"
              className="w-10 h-10 rounded-full flex items-center justify-center border-2 border-foreground/20 text-foreground/60 transition-all duration-200 hover:border-primary hover:text-primary hover:scale-110 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:border-foreground/20 disabled:hover:text-foreground/60"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
