import { Badge } from "@/components/ui/badge";
import { Building, Calendar, MapPin, Award, ExternalLink, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import roaringtonLogo from "@/assets/roarington-logo-96.webp";
import ovrlayLogo from "@/assets/ovrlay-logo-new.png";
import weownLogo from "@/assets/weown-logo-96.webp";


const Experience = () => {
  const experiences = [
    {
      title: "QA Lead and Marketing Support",
      company: "Roarington by TCCT",
      companyUrl: "https://roarington.com/",
      logo: roaringtonLogo,
      location: "Sarajevo",
      period: "May 2026 - Present",
      employmentType: "Full Time",
      current: true,
      color: "bg-primary",
      description: "Leading quality assurance at Roarington, working closely with developers to ensure quality across the entire stack. Own the end-to-end QA process - testing UI/UX, frontend, and backend to ensure a seamless, high-quality product. Conduct security code reviews to identify vulnerabilities and strengthen application safety. Monitor applications to ensure stability, performance, and a reliable user experience. Collaborate closely with the development team throughout the build and release cycle, and support the Marketing team by contributing to weekly newsletters and social media content.",
      technologies: ["Jira", "Manual Testing", "QA Leadership", "Security Reviews", "UI/UX Testing", "Marketing Support"]
    },
    {
      title: "QA Engineer",
      company: "Roarington by TCCT",
      companyUrl: "https://roarington.com/",
      logo: roaringtonLogo,
      location: "Sarajevo",
      period: "Mar 2025 - May 2026",
      employmentType: "Full Time",
      current: false,
      color: "bg-primary",
      description: "Conducting comprehensive testing including 3D showrooms, Digital Twins, and projects like the Basel Art Museum. Performing security testing using ZAP and SonarQube.",
      technologies: ["3D Testing", "Digital Twins", "ZAP", "SonarQube", "Contentful", "HubSpot"]
    },
    {
      title: "Software Quality Assurance Engineer",
      company: "OVRLAY",
      companyUrl: "https://www.obsphera.ai/",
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
      companyUrl: undefined,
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
      companyUrl: "https://roarington.com/",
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
      title: "Claude Code in Action",
      issuer: "Anthropic",
      date: "Apr 2026",
      emoji: "🤖",
      color: "bg-primary",
      description: "Agentic coding with Claude Code: context, tools, MCP, GitHub workflows.",
      file: "https://www.coursera.org/account/accomplishments/verify/DI646HSW76TC",
      skills: ["Claude Code", "MCP", "AI Workflows"]
    },
    {
      title: "Web Application Pentesting",
      issuer: "TryHackMe",
      date: "Sep 2025",
      emoji: "🔓",
      color: "bg-secondary",
      description: "31+ hours of web app penetration testing training.",
      file: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-W0KR2LMB4O.pdf",
      skills: ["Penetration Testing", "Web Security"]
    },
    {
      title: "Cyber Security 101",
      issuer: "TryHackMe",
      date: "Aug 2025",
      emoji: "🛡️",
      color: "bg-accent",
      description: "45+ hours of cybersecurity fundamentals.",
      file: "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-HLX9OKCHI7.pdf",
      skills: ["Security Fundamentals", "Risk Assessment"]
    },
    {
      title: "SEO and Content Marketing",
      issuer: "IBM",
      date: "Aug 2025",
      emoji: "📈",
      color: "bg-primary",
      description: "Digital marketing and SEO strategies.",
      file: "https://www.coursera.org/account/accomplishments/verify/165V6VXTRHL2",
      skills: ["SEO", "Content Marketing"]
    },
    {
      title: "ChatGPT + Zapier: Automate Email Replies with AI",
      issuer: "Coursera",
      date: "Jul 2025",
      emoji: "⚡",
      color: "bg-secondary",
      description: "AI-powered email automation and content strategy.",
      file: "https://www.coursera.org/account/accomplishments/verify/IIOIP5SCFKDW",
      skills: ["AI Automation", "Zapier", "ChatGPT"]
    },
    {
      title: "Playwright Python & Pytest",
      issuer: "Packt",
      date: "Apr 2025",
      emoji: "🎭",
      color: "bg-accent",
      description: "Web automation, CI/CD with GitHub Actions, BDD.",
      file: "https://www.coursera.org/account/accomplishments/verify/C4XTJV2P8YYY",
      skills: ["Playwright", "Python", "Pytest"]
    },
    {
      title: "Google Cybersecurity",
      issuer: "Google",
      date: "Feb 2024",
      emoji: "🔐",
      color: "bg-primary",
      description: "8 courses on cybersecurity foundations.",
      file: "https://www.coursera.org/account/accomplishments/specialization/EY4EJY3GAA5R",
      skills: ["Python", "Linux", "SQL"]
    },
    {
      title: "C# & .NET for Beginners",
      issuer: "Academy 387",
      date: "Feb 2023",
      emoji: "💻",
      color: "bg-secondary",
      description: "Fundamentals of C# and .NET including OOP and data structures.",
      file: "",
      skills: ["C#", ".NET", "OOP"]
    },
    {
      title: "Quality Assurance",
      issuer: "freeCodeCamp",
      date: "Nov 2022",
      emoji: "✅",
      color: "bg-accent",
      description: "TDD, assertion libraries, functional and integration testing.",
      file: "https://www.freecodecamp.org/certification/kahvedzic-semir/quality-assurance-v7",
      skills: ["QA", "Test Automation"]
    },
    {
      title: "Professional Software Testing",
      issuer: "Academy 387",
      date: "Apr 2022",
      emoji: "🧪",
      color: "bg-primary",
      description: "Test planning, execution, defect lifecycle, SDLC integration.",
      file: "",
      skills: ["Test Planning", "SDLC", "Defect Management"]
    },
    {
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "2022",
      emoji: "🎨",
      color: "bg-secondary",
      description: "HTML5 and CSS3 fundamentals: flexbox, grid, and accessibility.",
      file: "https://www.freecodecamp.org/certification/kahvedzic-semir/responsive-web-design",
      skills: ["HTML5", "CSS3", "Accessibility"]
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
              5+ years of breaking software and making it better!
            </p>
          </div>
        </ScrollReveal>

        {/* Experience Cards */}
        <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4 md:space-y-6">
          {experiences.map((exp, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="relative group">
                {/* Offset shadow */}
                <div className={`absolute inset-0 ${exp.color} rounded-xl sm:rounded-2xl translate-x-1.5 translate-y-1.5 sm:translate-x-2 sm:translate-y-2 transition-transform group-hover:translate-x-2 group-hover:translate-y-2 sm:group-hover:translate-x-3 sm:group-hover:translate-y-3`} />
                
                {/* Card */}
                <div className="relative bg-card border-2 border-foreground/15 rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-5 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                  <div className="flex items-start gap-2.5 sm:gap-3 md:gap-4 mb-2 sm:mb-3">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-lg sm:rounded-xl overflow-hidden border-2 border-foreground/10 bg-background p-1 sm:p-1.5">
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
                      <div className="flex items-start sm:items-center gap-1.5 sm:gap-2 flex-wrap mb-0.5 sm:mb-1">
                        <h3 className="font-heading font-bold text-foreground text-sm sm:text-base md:text-lg leading-tight">
                          {exp.title}
                        </h3>
                        {exp.current && (
                          <Badge className="bg-success text-success-foreground border-0 text-[10px] sm:text-xs font-bold rounded-full px-2 sm:px-3">
                            🟢 Current
                          </Badge>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-x-1.5 sm:gap-x-2 md:gap-x-3 gap-y-0.5 text-[10px] sm:text-xs md:text-sm text-muted-foreground">
                        <div className="flex items-center gap-0.5 sm:gap-1">
                          <Building size={10} className="sm:w-3 sm:h-3" />
                          {exp.companyUrl ? (
                            <a 
                              href={exp.companyUrl} 
                              target="_blank" 
                              rel="noopener noreferrer"
                              className="font-semibold hover:text-primary transition-colors underline-offset-2 hover:underline"
                            >
                              {exp.company}
                            </a>
                          ) : (
                            <span className="font-semibold">{exp.company}</span>
                          )}
                        </div>
                        <div className="flex items-center gap-0.5 sm:gap-1">
                          <MapPin size={10} className="sm:w-3 sm:h-3" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-1 sm:gap-1.5 md:gap-2 mt-0.5 sm:mt-1 text-[10px] sm:text-xs text-muted-foreground">
                        <div className="flex items-center gap-0.5 sm:gap-1">
                          <Calendar size={9} className="sm:w-3 sm:h-3" />
                          <span>{exp.period}</span>
                        </div>
                        <Badge className="bg-muted text-foreground border-0 text-[9px] sm:text-[10px] md:text-xs font-medium rounded-full px-1.5 sm:px-2">
                          {exp.employmentType}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <p className="text-[10px] sm:text-xs md:text-sm text-muted-foreground mb-2 sm:mb-3 leading-relaxed">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-1 sm:gap-1.5">
                    {exp.technologies.map((tech, techIndex) => (
                      <Badge 
                        key={techIndex} 
                        className={`${exp.color}/20 text-foreground border-0 text-[9px] sm:text-[10px] md:text-xs font-medium rounded-full px-2 sm:px-2.5`}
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
        <div id="certifications" className="mt-12 sm:mt-16 md:mt-20">
          <ScrollReveal>
            <h3 className="text-lg sm:text-xl md:text-2xl font-heading font-bold mb-4 sm:mb-6 md:mb-8 text-center text-foreground">
              🏆 11 Certifications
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
                      {cert.file && (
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
                      )}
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
