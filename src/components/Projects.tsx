import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import projectRoaringtonShowroom from "@/assets/project-roarington-showroom.webp";
import projectBaselMuseum from "@/assets/project-basel-museum.webp";
import projectObsphera from "@/assets/project-obsphera.webp";
import projectAutoZuerich from "@/assets/project-auto-zuerich.webp";
import projectMiILa from "@/assets/project-mi-i-la.webp";
import projectM2indesign from "@/assets/project-m2indesign.webp";

const Projects = () => {
  const projects = [
    {
      title: "Roarington 3D Showrooms",
      description: "Testing immersive 3D digital showrooms featuring luxury automotive experiences with Digital Twin technology.",
      image: projectRoaringtonShowroom,
      link: "https://roarington.com/",
      company: "Roarington"
    },
    {
      title: "Basel Art Museum Digital Experience",
      description: "QA for an interactive digital museum experience with modern art exhibitions and immersive technology.",
      image: projectBaselMuseum,
      link: "https://roarington.com/",
      company: "Roarington"
    },
    {
      title: "Auto Zürich Car Show",
      description: "QA testing for Switzerland's biggest automotive event platform with exhibitor management and visitor experiences.",
      image: projectAutoZuerich,
      link: "https://auto-zuerich.ch/",
      company: "OVRLAY"
    },
    {
      title: "Obsphera AI Platform",
      description: "Quality assurance for an AI-powered spatial computing platform enabling next-gen augmented reality experiences.",
      image: projectObsphera,
      link: "https://www.obsphera.ai/",
      company: "OVRLAY"
    },
    {
      title: "Mi-i-La Rent a Car",
      description: "Full website development and testing for a professional car rental service with booking system.",
      image: projectMiILa,
      link: "https://www.mi-i-la.com/",
      company: "Personal"
    },
    {
      title: "m2indesign - Interior Designer",
      description: "Website development and testing for a professional interior design studio showcasing elegant projects.",
      image: projectM2indesign,
      link: "https://m2indesign.com/",
      company: "Personal"
    }
  ];

  return (
    <section id="projects" className="py-12 sm:py-16 md:py-20 lg:py-28 bg-background relative overflow-hidden">
      {/* Background pattern */}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6 max-w-5xl mx-auto">
          {projects.map((project, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="relative group h-full">
                {/* Offset shadow */}
                <div className="absolute inset-0 bg-primary rounded-xl sm:rounded-2xl translate-x-1.5 translate-y-1.5 sm:translate-x-2 sm:translate-y-2 transition-transform group-hover:translate-x-2 group-hover:translate-y-2 sm:group-hover:translate-x-3 sm:group-hover:translate-y-3" />
                
                {/* Card */}
                <div className="relative bg-card border-2 border-foreground/15 rounded-xl sm:rounded-2xl overflow-hidden h-full flex flex-col transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                  {/* Image */}
                  <div className="relative aspect-video overflow-hidden border-b-2 border-foreground/10">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ring-1 ring-inset ring-foreground/5"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/40 to-transparent" />
                    <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 text-[10px] sm:text-xs font-semibold px-2 py-0.5 sm:py-1 bg-primary text-primary-foreground rounded-full">
                      {project.company}
                    </span>
                  </div>
                  
                  {/* Content */}
                  <div className="p-3 sm:p-4 md:p-5 flex-1 flex flex-col">
                    <h3 className="font-heading font-bold text-foreground text-sm sm:text-base md:text-lg mb-1.5 sm:mb-2 leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs md:text-sm text-muted-foreground mb-3 sm:mb-4 flex-1 leading-relaxed">
                      {project.description}
                    </p>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="w-full justify-center gap-1.5 sm:gap-2 text-xs sm:text-sm border-2 border-foreground/15 hover:border-primary hover:bg-primary/10 rounded-full"
                      asChild
                    >
                      <a href={project.link} target="_blank" rel="noopener noreferrer">
                        View Project <ExternalLink size={12} className="sm:w-3.5 sm:h-3.5" />
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
