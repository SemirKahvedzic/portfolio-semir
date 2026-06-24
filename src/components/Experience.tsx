import { Badge } from "@/components/ui/badge";
import { Building, Calendar, MapPin, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import roaringtonLogo from "@/assets/roarington-logo-96.webp";
import ovrlayLogo from "@/assets/ovrlay-logo-new.png";
import weownLogo from "@/assets/weown-logo-96.webp";


const Experience = () => {
  const companyGroups = [
    {
      company: "Roarington by TCCT",
      companyUrl: "https://roarington.com/",
      logo: roaringtonLogo,
      location: "Sarajevo · Remote",
      employmentType: "Full Time",
      totalDuration: "1 yr 4 mos",
      positions: [
        {
          title: "QA Lead and Marketing Support",
          period: "May 2026 - Present",
          current: true,
          color: "bg-primary",
          description: "Leading quality assurance at Roarington, working closely with developers to ensure quality across the entire stack. Own the end-to-end QA process - testing UI/UX, frontend, and backend to ensure a seamless, high-quality product. Conduct security code reviews to identify vulnerabilities and strengthen application safety. Monitor applications to ensure stability, performance, and a reliable user experience. Collaborate closely with the development team throughout the build and release cycle, and support the Marketing team by contributing to weekly newsletters and social media content.",
          technologies: ["Jira", "Manual Testing", "QA Leadership", "Security Reviews", "UI/UX Testing", "Marketing Support"]
        },
        {
          title: "QA Engineer",
          period: "Mar 2025 - May 2026",
          current: false,
          color: "bg-primary",
          description: "Conducting comprehensive testing including 3D showrooms, Digital Twins, and projects like the Basel Art Museum. Performing security testing using ZAP and SonarQube.",
          technologies: ["3D Testing", "Digital Twins", "ZAP", "SonarQube", "Contentful", "HubSpot"]
        }
      ]
    },
    {
      company: "OVRLAY",
      companyUrl: "https://www.obsphera.ai/",
      logo: ovrlayLogo,
      location: "Sarajevo",
      employmentType: "Full Time",
      totalDuration: "1 yr 4 mos",
      positions: [
        {
          title: "Software Quality Assurance Engineer",
          period: "Dec 2023 - Mar 2025",
          current: false,
          color: "bg-secondary",
          description: "Focused on ensuring comprehensive software quality assurance for cutting-edge applications and platforms.",
          technologies: ["QA Testing", "Software Quality", "Testing Methodologies"]
        }
      ]
    },
    {
      company: "WeOWN",
      companyUrl: undefined,
      logo: weownLogo,
      location: "Sarajevo",
      employmentType: "Full Time",
      totalDuration: "1 yr 8 mos",
      positions: [
        {
          title: "Software Quality Assurance Tester",
          period: "May 2022 - Dec 2023",
          current: false,
          color: "bg-accent",
          description: "Conducted penetration testing and security testing. Utilized Matomo, Azure DevOps, Postman API, and Swagger API for testing.",
          technologies: ["Penetration Testing", "Security Testing", "Azure DevOps", "OWASP ZAP", "Blockchain"]
        }
      ]
    },
    {
      company: "Roarington by TCCT",
      companyUrl: "https://roarington.com/",
      logo: roaringtonLogo,
      location: "Sarajevo",
      employmentType: "Part Time",
      totalDuration: "1 yr",
      positions: [
        {
          title: "Technical Support / Content Editor",
          period: "May 2023 - May 2024",
          current: false,
          color: "bg-primary",
          description: "Provided technical and customer support using HubSpot, Zendesk, and MetaMask. Managed content editing.",
          technologies: ["HubSpot", "Zendesk", "MetaMask", "Technical Support"]
        }
      ]
    }
  ];

  const certificates = [
    {
      title: "Web Application Pentesting",
      issuer: "TryHackMe",
      date: "Sep 2025",
      emoji: "🔓",
      color: "bg-primary",
      description: "31+ hours of web app penetration testing training.",
      file: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-W0KR2LMB4O.pdf",
      skills: ["Penetration Testing", "Web Security"]
    },
    {
      title: "Cyber Security 101",
      issuer: "TryHackMe",
      date: "Aug 2025",
      emoji: "🛡️",
      color: "bg-secondary",
      description: "45+ hours of cybersecurity fundamentals.",
      file: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-HLX9OKCHI7.pdf",
      skills: ["Security Fundamentals", "Risk Assessment"]
    },
    {
      title: "SEO and Content Marketing",
      issuer: "IBM",
      date: "Aug 2025",
      emoji: "📈",
      color: "bg-accent",
      description: "Digital marketing and SEO strategies.",
      file: "https://www.coursera.org/account/accomplishments/verify/165V6VXTRHL2",
      skills: ["SEO", "Content Marketing"]
    },
    {
      title: "Playwright Python & Pytest",
      issuer: "Packt",
      date: "Apr 2025",
      emoji: "🎭",
      color: "bg-primary",
      description: "Web automation testing mastery.",
      file: "https://www.coursera.org/account/accomplishments/verify/C4XTJV2P8YYY",
      skills: ["Playwright", "Python", "Pytest"]
    },
    {
      title: "Google Cybersecurity",
      issuer: "Google",
      date: "Feb 2024",
      emoji: "🔐",
      color: "bg-secondary",
      description: "8 courses on cybersecurity foundations.",
      file: "https://www.coursera.org/account/accomplishments/specialization/EY4EJY3GAA5R",
      skills: ["Python", "Linux", "SQL"]
    },
    {
      title: "Quality Assurance",
      issuer: "freeCodeCamp",
      date: "2022",
      emoji: "✅",
      color: "bg-accent",
      description: "Comprehensive QA certification.",
      file: "https://www.freecodecamp.org/certification/kahvedzic-semir/quality-assurance-v7",
      skills: ["QA", "Test Automation"]
    }
  ];

  return (
    <section id="experience" className="py-12 sm:py-16 md:py-20 lg:py-28 bg-muted/50 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-pattern opacity-30" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-heading font-bold mb-2 sm:mb-4 text-foreground">
              💼 My Journey
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-2xl mx-auto px-2">
              4+ years of breaking software and making it better!
            </p>
          </div>
        </ScrollReveal>

        {/* Experience Cards */}
        <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4 md:space-y-6">
          {companyGroups.map((group, groupIndex) => (
            <ScrollReveal key={groupIndex} delay={groupIndex * 100}>
              <div className="relative group">
                {/* Offset shadow */}
                <div className={`absolute inset-0 ${group.positions[0].color} rounded-xl sm:rounded-2xl translate-x-1.5 translate-y-1.5 sm:translate-x-2 sm:translate-y-2 transition-transform group-hover:translate-x-2 group-hover:translate-y-2 sm:group-hover:translate-x-3 sm:group-hover:translate-y-3`} />
                
                {/* Card */}
                <div className="relative bg-card border-2 border-foreground/15 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                  {/* Company Header */}
                  <div className="flex items-start gap-2.5 sm:gap-3 md:gap-4 mb-3 sm:mb-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-lg sm:rounded-xl overflow-hidden border-2 border-foreground/10 bg-background p-1 sm:p-1.5">
                        <img 
                          src={group.logo} 
                          alt={`${group.company} logo`} 
                          className="w-full h-full object-contain"
                          width="48"
                          height="48"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-heading font-bold text-foreground text-sm sm:text-base md:text-lg leading-tight">
                            {group.companyUrl ? (
                              <a 
                                href={group.companyUrl} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="hover:text-primary transition-colors underline-offset-2 hover:underline"
                              >
                                {group.company}
                              </a>
                            ) : (
                              group.company
                            )}
                          </h3>
                          <div className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 md:gap-x-3 gap-y-0.5 text-[10px] sm:text-xs md:text-sm text-muted-foreground mt-0.5">
                            <span className="font-medium">{group.employmentType}</span>
                            <span className="text-muted-foreground/60">·</span>
                            <span>{group.totalDuration}</span>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 gap-y-0.5 text-[10px] sm:text-xs text-muted-foreground mt-0.5">
                            <div className="flex items-center gap-0.5 sm:gap-1">
                              <MapPin size={10} className="sm:w-3 sm:h-3" />
                              <span>{group.location}</span>
                            </div>
                          </div>
                        </div>
                        {group.companyUrl && (
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-7 w-7 sm:h-8 sm:w-8 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10 -mr-1 -mt-1" 
                            asChild
                          >
                            <a href={group.companyUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${group.company} website`}>
                              <ExternalLink size={14} className="sm:w-4 sm:h-4" />
                            </a>
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Positions */}
                  <div className="relative pl-5 sm:pl-6 md:pl-7">
                    {/* Timeline line */}
                    {group.positions.length > 1 && (
                      <div className="absolute left-[7px] sm:left-[9px] md:left-[11px] top-2 bottom-4 w-0.5 bg-foreground/10 rounded-full" />
                    )}
                    
                    <div className="space-y-4 sm:space-y-5 md:space-y-6">
                      {group.positions.map((position, posIndex) => (
                        <div key={posIndex} className="relative">
                          {/* Timeline dot */}
                          {group.positions.length > 1 && (
                            <div className="absolute -left-[16px] sm:-left-[19px] md:-left-[23px] top-1.5 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-foreground/30 ring-2 ring-card" />
                          )}
                          
                          <div className="flex items-start gap-1.5 sm:gap-2 flex-wrap mb-1">
                            <h4 className="font-heading font-bold text-foreground text-xs sm:text-sm md:text-base leading-tight">
                              {position.title}
                            </h4>
                            {position.current && (
                              <Badge className="bg-success text-success-foreground border-0 text-[10px] sm:text-xs font-bold rounded-full px-2 sm:px-3">
                                🟢 Current
                              </Badge>
                            )}
                          </div>
                          
                          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 md:gap-2 mb-1.5 sm:mb-2 text-[10px] sm:text-xs text-muted-foreground">
                            <div className="flex items-center gap-0.5 sm:gap-1">
                              <Calendar size={9} className="sm:w-3 sm:h-3" />
                              <span>{position.period}</span>
                            </div>
                            <Badge className="bg-muted text-foreground border-0 text-[9px] sm:text-[10px] md:text-xs font-medium rounded-full px-1.5 sm:px-2">
                              {group.employmentType}
                            </Badge>
                          </div>
                          
                          <p className="text-[10px] sm:text-xs md:text-sm text-muted-foreground mb-2 sm:mb-3 leading-relaxed">
                            {position.description}
                          </p>
                          
                          <div className="flex flex-wrap gap-1 sm:gap-1.5">
                            {position.technologies.map((tech, techIndex) => (
                              <Badge 
                                key={techIndex} 
                                className={`${position.color}/20 text-foreground border-0 text-[9px] sm:text-[10px] md:text-xs font-medium rounded-full px-2 sm:px-2.5`}
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Certificates Section */}
        <div id="certifications" className="mt-12 sm:mt-16 md:mt-20">
          <ScrollReveal>
            <h3 className="text-lg sm:text-xl md:text-2xl font-heading font-bold mb-4 sm:mb-6 md:mb-8 text-center text-foreground">
              🏆 Certifications & Training
            </h3>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5">
            {certificates.map((cert, index) => (
              <ScrollReveal key={index} delay={index * 80}>
                <div className="relative group h-full">
                  {/* Offset shadow */}
                  <div className={`absolute inset-0 ${cert.color} rounded-xl sm:rounded-2xl translate-x-1.5 translate-y-1.5 sm:translate-x-2 sm:translate-y-2 transition-transform group-hover:translate-x-2 group-hover:translate-y-2 sm:group-hover:translate-x-3 sm:group-hover:translate-y-3`} />
                  
                  {/* Card */}
                  <div className="relative bg-card border-2 border-foreground/15 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 h-full flex flex-col transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                    <div className="flex items-start justify-between mb-1.5 sm:mb-2">
                      <span className="text-xl sm:text-2xl">{cert.emoji}</span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-7 w-7 sm:h-8 sm:w-8 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10" 
                        asChild
                      >
                        <a href={cert.file} target="_blank" rel="noopener noreferrer" aria-label={`View ${cert.title} certificate`}>
                          <ExternalLink size={14} className="sm:w-4 sm:h-4" />
                        </a>
                      </Button>
                    </div>
                    <h4 className="font-heading font-bold text-foreground text-xs sm:text-sm md:text-base mb-0.5 sm:mb-1 leading-tight">
                      {cert.title}
                    </h4>
                    <div className="flex items-center gap-1.5 sm:gap-2 text-[9px] sm:text-[10px] md:text-xs text-muted-foreground mb-1.5 sm:mb-2">
                      <span className="font-semibold">{cert.issuer}</span>
                      <span>•</span>
                      <span>{cert.date}</span>
                    </div>
                    <p className="text-[10px] sm:text-xs text-muted-foreground mb-2 sm:mb-3 flex-1">
                      {cert.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {cert.skills.map((skill, skillIndex) => (
                        <Badge 
                          key={skillIndex} 
                          className="bg-muted text-foreground border-0 text-[9px] sm:text-[10px] font-medium rounded-full px-1.5 sm:px-2"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
