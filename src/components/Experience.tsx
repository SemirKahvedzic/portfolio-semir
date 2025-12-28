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
      description: "Conducting comprehensive testing including 3D showrooms, Digital Twins, and projects like the Basel Art Museum. Performing security testing using ZAP and SonarQube to identify vulnerabilities and ensure robust application security.",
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
      description: "Conducted penetration testing and security testing to ensure software quality and cybersecurity. Utilized tools such as Matomo, Azure DevOps, Postman API, and Swagger API for testing and development.",
      technologies: ["Penetration Testing", "Security Testing", "Azure DevOps", "Postman API", "OWASP ZAP", "Blockchain", "Agile"]
    },
    {
      title: "Technical Support / Content Editor",
      company: "Roarington by TCCT",
      logo: roaringtonLogo,
      location: "Sarajevo",
      period: "May 2023 - May 2024",
      employmentType: "Part Time",
      current: false,
      description: "Provided technical and customer support using platforms like HubSpot, Zendesk, and MetaMask. Managed content editing and supported various technical operations.",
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
      title: "Search Engine Optimization and Content Marketing",
      issuer: "IBM",
      date: "Aug 2025",
      description: "Digital marketing course covering SEO strategies and content marketing best practices.",
      file: "https://www.coursera.org/account/accomplishments/verify/165V6VXTRHL2",
      skills: ["SEO", "Content Marketing", "Digital Marketing"]
    },
    {
      title: "Playwright Python and Pytest for Web Automation",
      issuer: "Packt",
      date: "Apr 2025",
      description: "Comprehensive course on web automation testing using Playwright, Python, and Pytest.",
      file: "https://www.coursera.org/account/accomplishments/verify/C4XTJV2P8YYY",
      skills: ["Playwright", "Python", "Pytest", "Test Automation"]
    },
    {
      title: "Google Cybersecurity Professional Certificate",
      issuer: "Google",
      date: "Feb 2024",
      description: "8 courses covering cybersecurity foundations, risk management, networks, Linux, SQL, and Python automation.",
      file: "https://www.coursera.org/account/accomplishments/specialization/EY4EJY3GAA5R",
      skills: ["Python", "Linux", "SQL", "SIEM", "IDS"]
    },
    {
      title: "Quality Assurance Certification",
      issuer: "freeCodeCamp",
      date: "2022",
      description: "Comprehensive quality assurance certification covering testing methodologies and automation.",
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
    <section id="experience" className="section-padding bg-muted/30">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4 text-foreground">
              Professional Experience
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              4+ years of experience in software quality assurance, penetration testing, and security assessment
            </p>
          </div>
        </ScrollReveal>

        {/* Experience Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-0 lg:left-1/2 lg:-translate-x-px top-0 bottom-0 w-0.5 bg-border hidden lg:block" />
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <ScrollReveal 
                key={index} 
                delay={index * 150}
                direction={index % 2 === 0 ? 'left' : 'right'}
              >
                <div className={`relative lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12 lg:ml-auto'}`}>
                  {/* Timeline dot */}
                  <div className={`absolute top-8 w-3 h-3 rounded-full hidden lg:block ${exp.current ? 'bg-primary' : 'bg-border'} ${index % 2 === 0 ? '-right-1.5' : '-left-1.5'}`} />
                  
                  <Card className="card-professional bg-card">
                    <CardHeader className="pb-3">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <img 
                            src={exp.logo} 
                            alt={`${exp.company} logo`} 
                            className="w-12 h-12 rounded-lg object-contain bg-background p-1.5"
                            width="48"
                            height="48"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <CardTitle className="text-lg text-foreground flex items-center gap-2 flex-wrap">
                            {exp.title}
                            {exp.current && (
                              <Badge className="bg-success/10 text-success border-success/30 text-xs">
                                Current
                              </Badge>
                            )}
                          </CardTitle>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground mt-1.5">
                            <div className="flex items-center gap-1">
                              <Building size={14} />
                              <span className="font-medium">{exp.company}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <MapPin size={14} />
                              <span>{exp.location}</span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                            <Calendar size={12} />
                            <span>{exp.period}</span>
                            <Badge variant="outline" className="text-xs px-1.5 py-0">
                              {exp.employmentType}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                        {exp.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.technologies.map((tech, techIndex) => (
                          <Badge key={techIndex} variant="secondary" className="text-xs">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Certificates Section */}
        <div id="certifications" className="mt-20">
          <ScrollReveal>
            <h3 className="text-2xl font-heading font-bold mb-8 text-center text-foreground">
              Certifications & Training
            </h3>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <ScrollReveal key={index} delay={index * 100}>
                <Card className="card-professional bg-card h-full">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-2">
                      <Award className="w-6 h-6 text-accent" />
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary" asChild>
                        <a href={cert.file} target="_blank" rel="noopener noreferrer" aria-label={`View ${cert.title} certificate`}>
                          <ExternalLink size={16} />
                        </a>
                      </Button>
                    </div>
                    <CardTitle className="text-base text-foreground leading-tight">
                      {cert.title}
                    </CardTitle>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                      <span className="font-medium">{cert.issuer}</span>
                      <span>•</span>
                      <span>{cert.date}</span>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                      {cert.description}
                    </p>
                    <div className="flex flex-wrap gap-1">
                      {cert.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary" className="text-xs">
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
        <div className="mt-16">
          <ScrollReveal>
            <h3 className="text-2xl font-heading font-bold mb-6 text-center text-foreground">
              Education
            </h3>
            <Card className="card-professional bg-card max-w-lg mx-auto">
              <CardHeader>
                <CardTitle className="text-foreground">{education.title}</CardTitle>
                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mt-2">
                  <div className="flex items-center gap-1">
                    <Building size={14} />
                    <span className="font-medium">{education.institution}</span>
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
              </CardHeader>
            </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Experience;