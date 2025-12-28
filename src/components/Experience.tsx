import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, Calendar, MapPin, Award, ExternalLink } from "lucide-react";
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
      description: "Provided technical and customer support using HubSpot, Zendesk, and MetaMask. Managed content editing.",
      technologies: ["HubSpot", "Zendesk", "MetaMask", "Technical Support"]
    }
  ];

  const certificates = [
    {
      title: "Web Application Pentesting Learning Path",
      issuer: "TryHackMe",
      date: "Sep 2025",
      description: "31+ hours of comprehensive web application penetration testing training.",
      file: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-W0KR2LMB4O.pdf",
      skills: ["Penetration Testing", "Web Security", "Vulnerability Assessment"]
    },
    {
      title: "Cyber Security 101 Learning Path",
      issuer: "TryHackMe",
      date: "Aug 2025",
      description: "45+ hours of foundational cybersecurity knowledge and practices.",
      file: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-HLX9OKCHI7.pdf",
      skills: ["Security Fundamentals", "Risk Assessment", "Security Policies"]
    },
    {
      title: "SEO and Content Marketing",
      issuer: "IBM",
      date: "Aug 2025",
      description: "Digital marketing course covering SEO strategies and content marketing.",
      file: "https://www.coursera.org/account/accomplishments/verify/165V6VXTRHL2",
      skills: ["SEO", "Content Marketing", "Digital Marketing"]
    },
    {
      title: "Playwright Python and Pytest",
      issuer: "Packt",
      date: "Apr 2025",
      description: "Web automation testing using Playwright, Python, and Pytest.",
      file: "https://www.coursera.org/account/accomplishments/verify/C4XTJV2P8YYY",
      skills: ["Playwright", "Python", "Pytest", "Test Automation"]
    },
    {
      title: "Google Cybersecurity Certificate",
      issuer: "Google",
      date: "Feb 2024",
      description: "8 courses covering cybersecurity foundations, Linux, SQL, and Python.",
      file: "https://www.coursera.org/account/accomplishments/specialization/EY4EJY3GAA5R",
      skills: ["Python", "Linux", "SQL", "SIEM"]
    },
    {
      title: "Quality Assurance Certification",
      issuer: "freeCodeCamp",
      date: "2022",
      description: "Comprehensive QA certification covering testing methodologies.",
      file: "https://www.freecodecamp.org/certification/kahvedzic-semir/quality-assurance-v7",
      skills: ["Quality Assurance", "Test Automation", "Software Testing"]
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
    <section id="experience" className="py-16 sm:py-20 lg:py-28 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold mb-3 sm:mb-4 text-foreground">
              Professional Experience
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
              4+ years of experience in software quality assurance, penetration testing, and security assessment
            </p>
          </div>
        </ScrollReveal>

        {/* Experience Cards - Simple stack on all screens */}
        <div className="max-w-3xl mx-auto space-y-4 sm:space-y-6">
          {experiences.map((exp, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <Card className="card-professional bg-card">
                <CardHeader className="pb-2 sm:pb-3">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="flex-shrink-0">
                      <img 
                        src={exp.logo} 
                        alt={`${exp.company} logo`} 
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg object-contain bg-background p-1 sm:p-1.5"
                        width="48"
                        height="48"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <CardTitle className="text-base sm:text-lg text-foreground flex items-start sm:items-center gap-2 flex-wrap">
                        <span className="leading-tight">{exp.title}</span>
                        {exp.current && (
                          <Badge className="bg-success/10 text-success border-success/30 text-xs shrink-0">
                            Current
                          </Badge>
                        )}
                      </CardTitle>
                      <div className="flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-0.5 text-xs sm:text-sm text-muted-foreground mt-1">
                        <div className="flex items-center gap-1">
                          <Building size={12} className="sm:w-3.5 sm:h-3.5" />
                          <span className="font-medium">{exp.company}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={12} className="sm:w-3.5 sm:h-3.5" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mt-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar size={11} className="sm:w-3 sm:h-3" />
                          <span>{exp.period}</span>
                        </div>
                        <Badge variant="outline" className="text-[10px] sm:text-xs px-1.5 py-0 h-4 sm:h-5">
                          {exp.employmentType}
                        </Badge>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    {exp.technologies.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="secondary" className="text-[10px] sm:text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        {/* Certificates Section */}
        <div id="certifications" className="mt-16 sm:mt-20">
          <ScrollReveal>
            <h3 className="text-xl sm:text-2xl font-heading font-bold mb-6 sm:mb-8 text-center text-foreground">
              Certifications & Training
            </h3>
          </ScrollReveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {certificates.map((cert, index) => (
              <ScrollReveal key={index} delay={index * 80}>
                <Card className="card-professional bg-card h-full">
                  <CardHeader className="pb-2 sm:pb-3">
                    <div className="flex items-start justify-between mb-1.5 sm:mb-2">
                      <Award className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                      <Button variant="ghost" size="icon" className="h-7 w-7 sm:h-8 sm:w-8 text-muted-foreground hover:text-primary" asChild>
                        <a href={cert.file} target="_blank" rel="noopener noreferrer" aria-label={`View ${cert.title} certificate`}>
                          <ExternalLink size={14} className="sm:w-4 sm:h-4" />
                        </a>
                      </Button>
                    </div>
                    <CardTitle className="text-sm sm:text-base text-foreground leading-tight">
                      {cert.title}
                    </CardTitle>
                    <div className="flex items-center gap-2 text-[10px] sm:text-xs text-muted-foreground mt-1">
                      <span className="font-medium">{cert.issuer}</span>
                      <span>•</span>
                      <span>{cert.date}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 leading-relaxed">
                      {cert.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {cert.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary" className="text-[10px] sm:text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div className="mt-12 sm:mt-16">
          <ScrollReveal>
            <h3 className="text-xl sm:text-2xl font-heading font-bold mb-4 sm:mb-6 text-center text-foreground">
              Education
            </h3>
            <Card className="card-professional bg-card max-w-md mx-auto">
              <CardHeader className="py-4 sm:py-6">
                <CardTitle className="text-base sm:text-lg text-foreground">{education.title}</CardTitle>
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm text-muted-foreground mt-1.5 sm:mt-2">
                  <div className="flex items-center gap-1">
                    <Building size={12} className="sm:w-3.5 sm:h-3.5" />
                    <span className="font-medium">{education.institution}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={12} className="sm:w-3.5 sm:h-3.5" />
                    <span>{education.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={12} className="sm:w-3.5 sm:h-3.5" />
                    <span>{education.period}</span>
                  </div>
                </div>
              </CardHeader>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Experience;