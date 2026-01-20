import { Badge } from "@/components/ui/badge";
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
      color: "bg-primary",
      bgColor: "bg-primary/10",
      skills: ["Manual Testing", "Penetration Testing", "Security Testing", "Performance Testing", "Load Testing", "3D Testing"]
    },
    {
      title: "Security & Cybersecurity",
      icon: <Shield className="w-5 h-5" />,
      color: "bg-secondary",
      bgColor: "bg-secondary/10",
      skills: ["OWASP ZAP", "SonarQube", "Cybersecurity", "Security Vulnerabilities", "Application Security"]
    },
    {
      title: "Development Tools",
      icon: <Code className="w-5 h-5" />,
      color: "bg-accent",
      bgColor: "bg-accent/10",
      skills: ["Azure DevOps", "Visual Studio Code", "Postman API", "Swagger API", "Python", "Playwright", "PyTest", "Webflow", "WordPress", "Figma", "Lovable"]
    },
    {
      title: "Analytics & SEO",
      icon: <BarChart3 className="w-5 h-5" />,
      color: "bg-primary",
      bgColor: "bg-primary/10",
      skills: ["Google Analytics", "Google Search Console", "Google Tag Manager", "SEO", "Analytics", "Matomo"]
    },
    {
      title: "Platforms & CRM",
      icon: <Database className="w-5 h-5" />,
      color: "bg-secondary",
      bgColor: "bg-secondary/10",
      skills: ["HubSpot", "Zendesk", "Contentful", "Strapi", "SendGrid", "CRM tools", "MetaMask"]
    },
    {
      title: "Specialized Testing",
      icon: <Gauge className="w-5 h-5" />,
      color: "bg-accent",
      bgColor: "bg-accent/10",
      skills: ["BrowserStack", "3D Models", "Unreal Engine", "Digital Twins", "WebApps", "Mobile Apps", "k6 Load Testing"]
    }
  ];

  const languages = ["Bosnian", "Serbian", "Croatian", "Montenegrian", "English"];

  return (
    <section id="skills" className="py-16 sm:py-20 lg:py-28 bg-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-pattern opacity-50" />
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <ScrollReveal>
          <div className="text-center mb-10 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold mb-3 sm:mb-4 text-foreground">
              ⚡ My Superpowers
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-2">
              Everything I use to find bugs, break things, and make software awesome!
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {skillCategories.map((category, index) => (
            <ScrollReveal key={index} delay={index * 80}>
              <div className="relative group">
                {/* Offset shadow */}
                <div className={`absolute inset-0 ${category.color} rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3`} />
                
                {/* Card */}
                <div className="relative bg-card border-2 border-foreground/15 rounded-2xl p-4 sm:p-5 h-full transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                  <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                    <div className={`p-2 sm:p-2.5 ${category.bgColor} rounded-xl text-foreground`}>
                      {category.icon}
                    </div>
                    <h3 className="font-heading font-bold text-foreground text-base sm:text-lg">
                      {category.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <Badge 
                        key={skillIndex} 
                        className="bg-muted text-foreground border-0 text-xs font-medium rounded-full px-3 py-1"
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

        {/* Languages Section */}
        <ScrollReveal delay={500}>
          <div className="relative max-w-2xl mx-auto group">
            {/* Offset shadow */}
            <div className="absolute inset-0 bg-accent rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3" />
            
            {/* Card */}
            <div className="relative bg-card border-2 border-foreground/15 rounded-2xl p-5 sm:p-6 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
              <div className="flex items-center gap-2 sm:gap-3 justify-center mb-4">
                <Globe className="w-5 h-5 text-accent" />
                <h3 className="font-heading font-bold text-foreground text-base sm:text-lg">
                  🌍 Languages I Speak
                </h3>
              </div>
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
                {languages.map((language, index) => (
                  <Badge 
                    key={index} 
                    className="bg-accent/20 text-foreground border-2 border-accent/30 text-xs sm:text-sm font-bold rounded-full px-4 py-1.5"
                  >
                    {language}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Skills;
