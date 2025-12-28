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
    <section id="skills" className="section-padding bg-background">
      <div className="container mx-auto px-6">
        <ScrollReveal>
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-heading font-bold mb-4 text-foreground">
              Technical Skills
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Comprehensive expertise in software quality assurance, penetration testing, security assessment, and test automation
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {skillCategories.map((category, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <Card className="card-professional bg-card h-full">
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-3 text-foreground text-lg">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      {category.icon}
                    </div>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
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
        <ScrollReveal delay={600}>
          <Card className="card-professional bg-card max-w-2xl mx-auto">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-3 text-center justify-center text-foreground">
                <Globe className="w-5 h-5 text-primary" />
                Languages
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap justify-center gap-3">
                {languages.map((language, index) => (
                  <Badge 
                    key={index} 
                    variant="outline" 
                    className="border-primary/30 text-foreground"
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