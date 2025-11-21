import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Shield, 
  Bug, 
  Gauge, 
  Code, 
  Database, 
  Globe, 
  Smartphone,
  Zap,
  Search,
  BarChart3
} from "lucide-react";

const Skills = ({ christmasEnabled }: { christmasEnabled: boolean }) => {
  const skillCategories = [
    {
      title: "Testing & QA",
      icon: <Bug className="w-6 h-6" />,
      skills: ["Manual Testing", "Penetration Testing", "Security Testing", "Performance Testing", "Load Testing", "3D Testing"]
    },
    {
      title: "Security & Cybersecurity",
      icon: <Shield className="w-6 h-6" />,
      skills: ["OWASP ZAP", "SonarQube", "Cybersecurity", "Security Vulnerabilities", "Application Security"]
    },
    {
      title: "Development Tools",
      icon: <Code className="w-6 h-6" />,
      skills: ["Azure DevOps", "Visual Studio Code", "Postman API", "Swagger API", "Python", "Playwright", "PyTest", "Webflow", "WordPress", "Figma", "Lovable"]
    },
    {
      title: "Analytics & SEO",
      icon: <BarChart3 className="w-6 h-6" />,
      skills: ["Google Analytics", "Google Search Console", "Google Tag Manager", "SEO", "Analytics", "Matomo"]
    },
    {
      title: "Platforms & CRM",
      icon: <Database className="w-6 h-6" />,
      skills: ["HubSpot", "Zendesk", "Contentful", "Strapi", "SendGrid", "CRM tools", "MetaMask"]
    },
    {
      title: "Specialized Testing",
      icon: <Gauge className="w-6 h-6" />,
      skills: ["BrowserStack", "3D Models", "Unreal Engine", "Digital Twins", "WebApps", "Mobile Apps", "k6 Load Testing"]
    }
  ];

  const languages = ["Bosnian", "Serbian", "Croatian", "Montenegrian", "English"];

  return (
    <section id="skills" className={`py-20 ${christmasEnabled ? 'bg-gradient-to-b from-background via-blue-950/10 to-background' : 'bg-background'}`}>
      <div className="container mx-auto px-6">
        {christmasEnabled && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-gradient-to-b from-blue-400/5 via-transparent to-cyan-400/5"></div>
          </div>
        )}
        <div className="text-center mb-16 relative">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 bg-gradient-primary bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive expertise in software quality assurance, security testing, and modern development tools
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12 relative">
          {skillCategories.map((category, index) => (
            <Card 
              key={index} 
              className={`backdrop-blur-glass hover:shadow-card transition-smooth group ${
                christmasEnabled 
                  ? 'bg-blue-950/20 border-blue-400/30 hover:border-blue-400/50 shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
                  : 'bg-glass border-glass'
              }`}
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-foreground group-hover:text-primary transition-smooth">
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-smooth">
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
                      className="bg-secondary/50 hover:bg-primary hover:text-primary-foreground transition-smooth cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Languages Section */}
        <Card className={`backdrop-blur-glass ${
          christmasEnabled 
            ? 'bg-blue-950/20 border-blue-400/30 shadow-[0_0_20px_rgba(59,130,246,0.1)]' 
            : 'bg-glass border-glass'
        }`}>
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-center justify-center">
              <Globe className="w-6 h-6" />
              Languages
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap justify-center gap-3">
              {languages.map((language, index) => (
                <Badge 
                  key={index} 
                  variant="outline" 
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                >
                  {language}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Skills;