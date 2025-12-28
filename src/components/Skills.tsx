import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Shield, 
  Bug, 
  Gauge, 
  Code, 
  Database, 
  Globe, 
  BarChart3
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const Skills = () => {
  const skillCategories = [
    {
      title: "Testing & QA",
      icon: <Bug className="w-5 h-5" />,
      skills: ["Manual Testing", "Penetration Testing", "Security Testing", "Performance Testing", "Load Testing", "3D Testing"]
    },
    {
      title: "Security & Cybersecurity",
      icon: <Shield className="w-5 h-5" />,
      skills: ["OWASP ZAP", "SonarQube", "Cybersecurity", "Security Vulnerabilities", "Application Security"]
    },
    {
      title: "Development Tools",
      icon: <Code className="w-5 h-5" />,
      skills: ["Azure DevOps", "Visual Studio Code", "Postman API", "Swagger API", "Python", "Playwright", "PyTest", "Webflow", "WordPress", "Figma", "Lovable"]
    },
    {
      title: "Analytics & SEO",
      icon: <BarChart3 className="w-5 h-5" />,
      skills: ["Google Analytics", "Google Search Console", "Google Tag Manager", "SEO", "Analytics", "Matomo"]
    },
    {
      title: "Platforms & CRM",
      icon: <Database className="w-5 h-5" />,
      skills: ["HubSpot", "Zendesk", "Contentful", "Strapi", "SendGrid", "CRM tools", "MetaMask"]
    },
    {
      title: "Specialized Testing",
      icon: <Gauge className="w-5 h-5" />,
      skills: ["BrowserStack", "3D Models", "Unreal Engine", "Digital Twins", "WebApps", "Mobile Apps", "k6 Load Testing"]
    }
  ];

  const languages = ["Bosnian", "Serbian", "Croatian", "Montenegrian", "English"];

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold mb-3 sm:mb-4 text-foreground">
              Technical Skills
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
              Comprehensive expertise in software quality assurance, penetration testing, security assessment, and test automation
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {skillCategories.map((category, index) => (
            <ScrollReveal key={index} delay={index * 80}>
              <Card className="card-professional bg-card h-full">
                <CardHeader className="pb-2 sm:pb-3">
                  <CardTitle className="flex items-center gap-2 sm:gap-3 text-foreground text-base sm:text-lg">
                    <div className="p-1.5 sm:p-2 bg-primary/10 rounded-lg text-primary">
                      {category.icon}
                    </div>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex} 
                        variant="secondary" 
                        className="text-xs font-normal"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        {/* Languages Section */}
        <ScrollReveal delay={500}>
          <Card className="card-professional bg-card max-w-2xl mx-auto">
            <CardHeader className="pb-2 sm:pb-3">
              <CardTitle className="flex items-center gap-2 sm:gap-3 text-center justify-center text-foreground text-base sm:text-lg">
                <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                Languages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {languages.map((language, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className="border-primary/30 text-foreground text-xs sm:text-sm"
                  >
                    {language}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Skills;