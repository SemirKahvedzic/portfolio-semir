import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, Calendar, MapPin } from "lucide-react";
import roaringtonLogo from "@/assets/roarington-logo-new.png";
import ovrlayLogo from "@/assets/ovrlay-logo-new.png";
import weownLogo from "@/assets/weown-real-logo.png";
import gimnazijaLogo from "@/assets/gimnazija-logo.png";

const Experience = () => {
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

  const education = {
    title: "High School",
    institution: "IV Gimnazija",
    logo: gimnazijaLogo,
    location: "Sarajevo",
    period: "Jan 2007 - Jan 2011"
  };

  return (
    <section id="experience" className="py-20 bg-muted/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Professional Experience
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Track record of delivering high-quality software through comprehensive testing and quality assurance
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="relative">
          
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative">
                {/* Line segment to next bullet */}
                {index < experiences.length - 1 && (
                  <div className="absolute left-7 top-8 w-1 h-16 bg-gradient-primary shadow-[0_0_20px_hsl(var(--primary)/0.6)] hidden lg:block before:absolute before:inset-0 before:bg-gradient-primary before:blur-md before:opacity-75"></div>
                )}
                
                {/* Timeline dot */}
                <div className="absolute left-5 w-6 h-6 bg-gradient-primary rounded-full border-4 border-background shadow-[0_0_25px_hsl(var(--primary)/0.8)] hidden lg:block before:absolute before:inset-0 before:bg-gradient-primary before:rounded-full before:blur-lg before:opacity-90 animate-pulse"></div>
                
                <Card className="lg:ml-16 bg-glass border-glass backdrop-blur-glass hover:shadow-card transition-smooth">
                  <CardHeader>
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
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
                              <Badge variant="default" className="bg-success text-success-foreground">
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
                          className="bg-secondary/50 hover:bg-primary hover:text-primary-foreground transition-smooth"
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

        {/* Education Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-6 text-center bg-gradient-primary bg-clip-text text-transparent">
            Education
          </h3>
          <Card className="bg-glass border-glass backdrop-blur-glass max-w-2xl mx-auto">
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