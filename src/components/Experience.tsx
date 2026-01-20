import { Badge } from "@/components/ui/badge";
import { Building, Calendar, MapPin, Award, ExternalLink, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import roaringtonLogo from "@/assets/roarington-logo-optimized.webp";
import ovrlayLogo from "@/assets/ovrlay-logo-new.png";
import weownLogo from "@/assets/weown-logo-optimized.webp";
import gimnazijaLogo from "@/assets/gimnazija-logo.png";

const Experience = () => {
  const experiences = [
    {
      title: "QA Engineer",
      company: "Roarington by TCCT",
      logo: roaringtonLogo,
      location: "Sarajevo",
      period: "Mar 2025 - Present",
      employmentType: "Full Time",
      current: true,
      color: "bg-primary",
      description: "Conducting comprehensive testing including 3D showrooms, Digital Twins, and projects like the Basel Art Museum. Performing security testing using ZAP and SonarQube.",
      technologies: ["3D Testing", "Digital Twins", "ZAP", "SonarQube", "Contentful", "HubSpot"]
    },
    {
      title: "Software Quality Assurance Engineer",
      company: "OVRLAY",
      logo: ovrlayLogo,
      location: "Sarajevo",
      period: "Dec 2023 - Mar 2025",
      employmentType: "Full Time",
      current: false,
      color: "bg-secondary",
      description: "Focused on ensuring comprehensive software quality assurance for cutting-edge applications and platforms.",
      technologies: ["QA Testing", "Software Quality", "Testing Methodologies"]
    },
    {
      title: "Software Quality Assurance Tester",
      company: "WeOWN",
      logo: weownLogo,
      location: "Sarajevo",
      period: "May 2022 - Dec 2023",
      employmentType: "Full Time",
      current: false,
      color: "bg-accent",
      description: "Conducted penetration testing and security testing. Utilized Matomo, Azure DevOps, Postman API, and Swagger API for testing.",
      technologies: ["Penetration Testing", "Security Testing", "Azure DevOps", "OWASP ZAP", "Blockchain"]
    },
    {
      title: "Technical Support / Content Editor",
      company: "Roarington by TCCT",
      logo: roaringtonLogo,
      location: "Sarajevo",
      period: "May 2023 - May 2024",
      employmentType: "Part Time",
      current: false,
      color: "bg-primary",
      description: "Provided technical and customer support using HubSpot, Zendesk, and MetaMask. Managed content editing.",
      technologies: ["HubSpot", "Zendesk", "MetaMask", "Technical Support"]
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

  const education = {
    title: "High School",
    institution: "IV Gimnazija",
    logo: gimnazijaLogo,
    location: "Sarajevo",
    period: "2007 - 2011"
  };

  return (
    <section id="experience" className="py-16 sm:py-20 lg:py-28 bg-muted/50 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-pattern opacity-30" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold mb-3 sm:mb-4 text-foreground">
              💼 My Journey
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
              4+ years of breaking software and making it better!
            </p>
          </div>
        </ScrollReveal>

        {/* Experience Cards */}
        <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
          {experiences.map((exp, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="relative group">
                {/* Offset shadow */}
                <div className={`absolute inset-0 ${exp.color} rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3`} />
                
                {/* Card */}
                <div className="relative bg-card border-2 border-foreground/15 rounded-2xl p-4 sm:p-5 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                  <div className="flex items-start gap-3 sm:gap-4 mb-3">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden border-2 border-foreground/10 bg-background p-1.5">
                        <img 
                          src={exp.logo} 
                          alt={`${exp.company} logo`} 
                          className="w-full h-full object-contain"
                          width="48"
                          height="48"
                          loading="lazy"
                        />
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start sm:items-center gap-2 flex-wrap mb-1">
                        <h3 className="font-heading font-bold text-foreground text-base sm:text-lg leading-tight">
                          {exp.title}
                        </h3>
                        {exp.current && (
                          <Badge className="bg-success text-success-foreground border-0 text-xs font-bold rounded-full px-3">
                            🟢 Current
                          </Badge>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-0.5 text-xs sm:text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Building size={12} />
                          <span className="font-semibold">{exp.company}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={12} />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar size={11} />
                          <span>{exp.period}</span>
                        </div>
                        <Badge className="bg-muted text-foreground border-0 text-[10px] sm:text-xs font-medium rounded-full px-2">
                          {exp.employmentType}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground mb-3 leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex} 
                        className={`${exp.color}/20 text-foreground border-0 text-[10px] sm:text-xs font-medium rounded-full px-2.5`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Certificates Section */}
        <div id="certifications" className="mt-16 sm:mt-20">
          <ScrollReveal>
            <h3 className="text-xl sm:text-2xl font-heading font-bold mb-6 sm:mb-8 text-center text-foreground">
              🏆 Certifications & Training
            </h3>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {certificates.map((cert, index) => (
              <ScrollReveal key={index} delay={index * 80}>
                <div className="relative group h-full">
                  {/* Offset shadow */}
                  <div className={`absolute inset-0 ${cert.color} rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3`} />
                  
                  {/* Card */}
                  <div className="relative bg-card border-2 border-foreground/15 rounded-2xl p-4 sm:p-5 h-full flex flex-col transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-2xl">{cert.emoji}</span>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 rounded-full text-muted-foreground hover:text-primary hover:bg-primary/10" 
                        asChild
                      >
                        <a href={cert.file} target="_blank" rel="noopener noreferrer" aria-label={`View ${cert.title} certificate`}>
                          <ExternalLink size={16} />
                        </a>
                      </Button>
                    </div>
                    <h4 className="font-heading font-bold text-foreground text-sm sm:text-base mb-1 leading-tight">
                      {cert.title}
                    </h4>
                    <div className="flex items-center gap-2 text-[10px] sm:text-xs text-muted-foreground mb-2">
                      <span className="font-semibold">{cert.issuer}</span>
                      <span>•</span>
                      <span>{cert.date}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3 flex-1">
                      {cert.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {cert.skills.map((skill, skillIndex) => (
                        <Badge 
                          key={skillIndex} 
                          className="bg-muted text-foreground border-0 text-[10px] font-medium rounded-full px-2"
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

        {/* Education Section */}
        <div className="mt-12 sm:mt-16">
          <ScrollReveal>
            <h3 className="text-xl sm:text-2xl font-heading font-bold mb-4 sm:mb-6 text-center text-foreground">
              🎓 Education
            </h3>
            <div className="relative max-w-md mx-auto group">
              {/* Offset shadow */}
              <div className="absolute inset-0 bg-secondary rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3" />
              
              {/* Card */}
              <div className="relative bg-card border-2 border-foreground/15 rounded-2xl p-5 sm:p-6 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                <h4 className="font-heading font-bold text-foreground text-base sm:text-lg mb-2">{education.title}</h4>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Building size={14} />
                    <span className="font-semibold">{education.institution}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={14} />
                    <span>{education.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{education.period}</span>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Experience;
