import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, Calendar, MapPin, Award, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import roaringtonLogo from "@/assets/roarington-logo-optimized.webp";
import ovrlayLogo from "@/assets/ovrlay-logo-new.png";
import weownLogo from "@/assets/weown-logo-optimized.webp";
import gimnazijaLogo from "@/assets/gimnazija-logo.png";

const Experience = ({ christmasEnabled }: { christmasEnabled: boolean }) => {
  const experiences = [
    {
      title: "QA Engineer",
      company: "Roarington by TCCT",
      logo: roaringtonLogo,
      location: "Sarajevo",
      period: "Mar 2025 - Present",
      current: true,
      description: "Conducting comprehensive testing including 3D showrooms, Digital Twins, and projects like the Basel Art Museum. Performing security testing using ZAP and SonarQube to identify vulnerabilities and ensure robust application security. Managing content in Contentful and supporting marketing automation in HubSpot.",
      technologies: ["3D Testing", "Digital Twins", "ZAP", "SonarQube", "Contentful", "HubSpot"]
    },
    {
      title: "Software Quality Assurance Engineer",
      company: "OVRLAY",
      logo: ovrlayLogo,
      location: "Sarajevo",
      period: "Dec 2023 - Mar 2025",
      current: false,
      description: "Focused on ensuring comprehensive software quality assurance for cutting-edge applications and platforms.",
      technologies: ["QA Testing", "Software Quality", "Testing Methodologies"]
    },
    {
      title: "Software Quality Assurance Tester",
      company: "WeOWN",
      logo: weownLogo,
      location: "Sarajevo",
      period: "May 2022 - Jun 2024",
      current: false,
      description: "Conducted penetration testing and security testing to ensure software quality and cybersecurity. Utilized tools such as Matomo, Azure DevOps, Postman API, and Swagger API for testing and development. Performed load testing using k6 and ensured API testing and security with OWASP ZAP. Supported Agile methodologies and collaborated on blockchain-related projects, including smart contracts.",
      technologies: ["Penetration Testing", "Security Testing", "Azure DevOps", "Postman API", "Swagger API", "k6", "OWASP ZAP", "Blockchain", "Smart Contracts", "Agile"]
    },
    {
      title: "Technical Support / Content Editor",
      company: "Roarington by TCCT",
      logo: roaringtonLogo,
      location: "Sarajevo",
      period: "May 2023 - May 2024",
      current: false,
      description: "Provided technical and customer support using platforms like HubSpot, Zendesk, and MetaMask. Managed content editing and supported various technical operations.",
      technologies: ["HubSpot", "Zendesk", "MetaMask", "Technical Support", "Content Management"]
    }
  ];

  const certificates = [
    {
      title: "Web Application Pentesting Learning Path",
      issuer: "TryHackMe",
      date: "Sep 12, 2025",
      description: "31 hours 53 minutes of comprehensive web application penetration testing training.",
      file: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-W0KR2LMB4O.pdf",
      skills: ["Penetration Testing", "Web Security", "Vulnerability Assessment"]
    },
    {
      title: "Cyber Security 101 Learning Path",
      issuer: "TryHackMe",
      date: "Aug 28, 2025",
      description: "45 hours 53 minutes of foundational cybersecurity knowledge and practices.",
      file: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-HLX9OKCHI7.pdf",
      skills: ["Security Fundamentals", "Risk Assessment", "Security Policies"]
    },
    {
      title: "Search Engine Optimization and Content Marketing",
      issuer: "IBM",
      date: "Aug 1, 2025",
      description: "Digital marketing course covering SEO strategies and content marketing best practices.",
      file: "https://www.coursera.org/account/accomplishments/verify/165V6VXTRHL2",
      skills: ["SEO", "Content Marketing", "Digital Marketing"]
    },
    {
      title: "Playwright Python and Pytest for Web Automation Testing",
      issuer: "Packt",
      date: "Apr 26, 2025",
      description: "Comprehensive course on web automation testing using Playwright, Python, and Pytest frameworks.",
      file: "https://www.coursera.org/account/accomplishments/verify/C4XTJV2P8YYY?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
      skills: ["Playwright", "Python", "Pytest", "Test Automation"]
    },
    {
      title: "Google Cybersecurity Professional Certificate",
      issuer: "Google",
      date: "Feb 27, 2024",
      description: "Completed 8 courses covering foundations of cybersecurity, risk management, networks, Linux, SQL, SIEM tools, IDS, Python automation, and job preparation.",
      file: "https://www.coursera.org/account/accomplishments/specialization/EY4EJY3GAA5R",
      skills: ["Python", "Linux", "SQL", "SIEM", "IDS", "Risk Management"]
    },
    {
      title: "Quality Assurance Certification",
      issuer: "freeCodeCamp",
      date: "2022",
      description: "Comprehensive quality assurance certification covering testing methodologies, automation, and best practices in software quality assurance.",
      file: "https://www.freecodecamp.org/certification/kahvedzic-semir/quality-assurance-v7",
      skills: ["Quality Assurance", "Testing Methodologies", "Test Automation", "Software Testing"]
    }
  ];

  const education = {
    title: "High School",
    institution: "IV Gimnazija",
    logo: gimnazijaLogo,
    location: "Sarajevo",
    period: "Jan 2007 - Jan 2011"
  };

  return (
    <section id="experience" className={`py-20 relative ${christmasEnabled ? 'bg-gradient-to-b from-background via-blue-950/10 to-blue-950/5' : 'bg-muted/20'}`}>
      <div className="container mx-auto px-6">
        {christmasEnabled && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-400/5 via-blue-500/5 to-transparent"></div>
          </div>
        )}
        <div className="text-center mb-16 relative">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Professional Experience
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Track record of delivering high-quality software through comprehensive testing and quality assurance
          </p>
        </div>

        {/* Experience Timeline - Simple Clean Design */}
        <div className="relative">
          {/* Simple timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border hidden lg:block"></div>
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {/* Timeline dot - larger and shiny for first item */}
                <div className={`absolute border-2 border-background rounded-full hidden lg:block ${
                  index === 0 
                    ? 'left-5 w-6 h-6 bg-gradient-primary shadow-[0_0_20px_hsl(var(--primary)/0.6)] animate-pulse' 
                    : 'left-6 w-4 h-4 bg-primary'
                }`}></div>
                
                <Card className={`lg:ml-16 hover:shadow-lg transition-shadow ${
                  christmasEnabled 
                    ? 'bg-blue-950/20 border-blue-400/30 backdrop-blur-glass shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
                    : 'bg-card border-border'
                }`}>
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <img 
                          src={exp.logo} 
                          alt={`${exp.company} logo`} 
                          className="w-16 h-16 rounded-lg object-contain bg-background/50 p-2" 
                          width="64" 
                          height="64"
                          title={`${exp.company} company logo`}
                          loading="lazy"
                        />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-foreground flex items-center gap-2">
                          {exp.title}
                          {exp.current && (
                            <Badge variant="default" className="bg-success text-success-foreground hover:bg-success">
                              Current
                            </Badge>
                          )}
                        </CardTitle>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-muted-foreground mt-2">
                          <div className="flex items-center gap-1">
                            <Building size={16} />
                            <span className="font-medium">{exp.company}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin size={16} />
                            <span>{exp.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar size={16} />
                            <span>{exp.period}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {exp.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={techIndex} 
                          variant="secondary"
                          className="bg-secondary/50 hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Certificates Section */}
        <div id="certifications" className="mt-20">
          <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-primary bg-clip-text text-transparent">
            Certifications & Training
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <Card key={index} className="bg-card border-border hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <Award className="w-8 h-8 text-primary flex-shrink-0" />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-muted-foreground hover:text-black dark:hover:text-white"
                      asChild
                    >
                      <a href={cert.file} target="_blank" rel="noopener noreferrer" aria-label={`View ${cert.title} certificate`}>
                        <ExternalLink size={16} />
                      </a>
                    </Button>
                  </div>
                  <CardTitle className="text-lg text-foreground leading-tight">
                    {cert.title}
                  </CardTitle>
                  <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Building size={14} />
                      <span className="font-medium">{cert.issuer}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{cert.date}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm mb-3 leading-relaxed">
                    {cert.description}
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {cert.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex} 
                        variant="secondary"
                        className="text-xs bg-secondary/50 hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-primary bg-clip-text text-transparent">
            Education
          </h3>
          <Card className="bg-card border-border max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-foreground">{education.title}</CardTitle>
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-muted-foreground mt-2">
                <div className="flex items-center gap-1">
                  <Building size={16} />
                  <span className="font-medium">{education.institution}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={16} />
                  <span>{education.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={16} />
                  <span>{education.period}</span>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Experience;