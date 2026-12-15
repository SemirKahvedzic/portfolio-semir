import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Download, Mail, Linkedin, Calendar, MapPin, ArrowLeft, Briefcase, Code, Shield, Terminal, CheckCircle, Clock, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
const QAEngineerSarajevo = () => {
  const techStack = {
    "Testing Tools": ["Playwright", "Cypress", "Selenium", "Postman", "k6", "OWASP ZAP"],
    "Languages": ["Python", "TypeScript", "JavaScript"],
    "CI/CD & DevOps": ["Azure DevOps", "GitHub Actions", "Jenkins", "Docker"],
    "Security": ["OWASP ZAP", "SonarQube", "Burp Suite", "Security Auditing"],
    "Project Management": ["Jira", "Confluence", "Azure Boards", "Notion"]
  };
  const experience = [{
    company: "Roarington",
    role: "QA Lead & Marketing Support",
    period: "May 2026 - Present",
    highlights: ["End-to-end QA ownership", "Playwright / PyTest regression", "Security code reviews"]
  }, {
    company: "Roarington by TCCT",
    role: "QA Engineer",
    period: "Mar 2025 - May 2026",
    highlights: ["3D showrooms & Digital Twins", "Basel Art Museum project", "OWASP ZAP & SonarQube"]
  }, {
    company: "OVRLAY",
    role: "Software QA Engineer",
    period: "Jun 2024 - Mar 2025",
    highlights: ["Cross-browser testing (BrowserStack)", "k6 load testing", "Analytics validation (GA, GTM)"]
  }, {
    company: "WeOwn",
    role: "Software QA Engineer",
    period: "May 2022 - Jun 2024",
    highlights: ["Blockchain & smart contract testing", "Penetration testing", "API testing (Postman, Swagger)"]
  }];
  return <>
      <Helmet>
        <title>About | Semir Kahvedžić - QA Engineer Sarajevo</title>
        <meta name="description" content="QA Engineer in Sarajevo with 4+ years in manual testing, Playwright automation & API testing. Available for full-time, contract & remote roles." />
        <link rel="canonical" href="https://portfoliosemir.com/qa-engineer-sarajevo" />
        <meta property="og:title" content="About | Semir Kahvedžić - QA Engineer" />
        <meta property="og:description" content="Experienced QA Engineer in Sarajevo with 4+ years in manual testing, Playwright automation, security testing. Available for hire." />
        <meta property="og:url" content="https://portfoliosemir.com/qa-engineer-sarajevo" />
        <meta property="og:type" content="profile" />
        <meta name="twitter:title" content="About | Semir Kahvedžić - QA Engineer" />
        <meta name="twitter:description" content="Experienced QA Engineer in Sarajevo with 4+ years in manual testing, Playwright automation, security testing. Available for hire." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Semir Kahvedžić",
            "jobTitle": "QA Lead",
            "description": "Experienced QA Engineer based in Sarajevo with expertise in manual testing, Playwright automation, security testing, and API testing.",
            "url": "https://portfoliosemir.com/qa-engineer-sarajevo",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Sarajevo",
              "addressCountry": "Bosnia and Herzegovina"
            },
            "knowsAbout": ["Software Quality Assurance", "Playwright", "Security Testing", "API Testing", "Test Automation"],
            "sameAs": ["https://linkedin.com/in/semir-kahvedžić-469482238"]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What is your experience with test automation?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "I have 4+ years of experience with test automation, specializing in Playwright and PyTest. I've built comprehensive automation frameworks from scratch, implemented CI/CD pipelines with Azure DevOps and GitHub Actions, and created end-to-end test suites for web applications, APIs, and 3D applications."
                }
              },
              {
                "@type": "Question",
                "name": "Are you available for remote work?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes! I'm fully available for remote work and have extensive experience working with distributed teams across different time zones. I'm also open to hybrid arrangements in Sarajevo or occasional travel for on-site meetings if required."
                }
              },
              {
                "@type": "Question",
                "name": "Do you have experience with security testing?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Yes, I have hands-on experience with security testing tools like OWASP ZAP and Burp Suite. I've conducted penetration testing, vulnerability assessments, and implemented security-focused testing practices in CI/CD pipelines. I also hold certifications in cybersecurity fundamentals."
                }
              },
              {
                "@type": "Question",
                "name": "What is your availability and notice period?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "I'm currently available for new opportunities. For contract work, I can typically start within 1-2 weeks. For full-time positions, my availability depends on current commitments but I'm flexible and open to discussing start dates that work for both parties."
                }
              },
              {
                "@type": "Question",
                "name": "What industries have you worked in?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "I've worked across diverse industries including FinTech, Web3/Gaming, Digital Twins, SaaS platforms, and 3D applications. This varied experience allows me to quickly adapt to new domains and understand industry-specific requirements and compliance standards."
                }
              },
              {
                "@type": "Question",
                "name": "What are your contract rates?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "My rates depend on the project scope, duration, and specific requirements. I offer competitive rates for both hourly and fixed-price engagements. Please contact me directly to discuss your project needs and receive a personalized quote."
                }
              }
            ]
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://portfoliosemir.com/" },
              { "@type": "ListItem", "position": 2, "name": "QA Engineer Sarajevo" }
            ]
          })}
        </script>
      </Helmet>

      <main className="min-h-screen bg-background">
        <Navigation />
        
        {/* Hero Section */}
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-hero relative overflow-hidden">
          <div className="absolute inset-0 bg-pattern opacity-50" />
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <ScrollReveal>
              <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Portfolio
              </Link>
              
              
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 text-foreground">
                QA Engineer in Sarajevo - <span className="gradient-text">Semir Kahvedžić</span>
              </h1>
              
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mb-6 sm:mb-8">
                Software Quality Assurance Engineer with 4+ years of experience in manual testing,
                automation testing (Playwright), and security testing. Based in Sarajevo, available 
                for full-time, contract, and remote positions.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <Button size="lg" className="font-heading font-bold rounded-full border-2 border-foreground/20 shadow-cartoon hover:shadow-lg hover:-translate-y-1 transition-all" asChild>
                  <a href="mailto:semirfsk@gmail.com?subject=Job%20Opportunity">
                    <Mail className="w-5 h-5" />
                    Contact Me
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="font-heading font-bold rounded-full border-2 border-foreground/20 bg-card shadow-cartoon hover:shadow-lg hover:-translate-y-1 transition-all" asChild>
                  <a href="https://cal.com/semir-kahvedzic-kmfakz" target="_blank" rel="noopener noreferrer">
                    <Calendar className="w-5 h-5" />
                    Schedule Interview
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="font-heading font-bold rounded-full border-2 border-foreground/20 bg-card shadow-cartoon hover:shadow-lg hover:-translate-y-1 transition-all" asChild>
                  <a href="https://linkedin.com/in/semir-kahvedžić-469482238" target="_blank" rel="noopener noreferrer">
                    <Linkedin className="w-5 h-5" />
                    LinkedIn Profile
                  </a>
                </Button>
              </div>

              {/* Quick Info Pills */}
              
            </ScrollReveal>
          </div>
        </section>

        {/* Work Type Section */}
        <section className="py-12 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="flex flex-wrap justify-center gap-4">
              {[{
              icon: <Briefcase className="w-5 h-5" />,
              label: "Full-time"
            }, {
              icon: <Code className="w-5 h-5" />,
              label: "Contract"
            }, {
              icon: <Globe className="w-5 h-5" />,
              label: "Remote"
            }, {
              icon: <MapPin className="w-5 h-5" />,
              label: "Sarajevo Hybrid"
            }].map((item, index) => <div key={index} className="flex items-center gap-2 bg-card border-2 border-foreground/10 rounded-xl px-5 py-3">
                  <span className="text-primary">{item.icon}</span>
                  <span className="font-heading font-bold">{item.label}</span>
                </div>)}
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <ScrollReveal>
              <div className="text-center mb-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold mb-4 text-foreground">
                  🛠️ Technical Skills
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Comprehensive toolkit for ensuring software quality across all stages of development.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {Object.entries(techStack).map(([category, tools], index) => <ScrollReveal key={category} delay={index * 100} direction="up">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-primary rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3" />
                    <div className="relative bg-card border-2 border-foreground/15 rounded-2xl p-6">
                      <h3 className="font-heading font-bold text-lg mb-4 text-foreground">{category}</h3>
                      <div className="flex flex-wrap gap-2">
                        {tools.map(tool => <Badge key={tool} variant="secondary" className="text-xs font-medium">
                            {tool}
                          </Badge>)}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>)}
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6">
            <ScrollReveal>
              <div className="text-center mb-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold mb-4 text-foreground">
                  💼 Professional Experience
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Track record of delivering quality assurance for web, mobile, and specialized applications.
                </p>
              </div>
            </ScrollReveal>

            <div className="max-w-3xl mx-auto space-y-6">
              {experience.map((job, index) => <ScrollReveal key={index} delay={index * 100} direction="up">
                  <div className="relative group">
                    <div className="absolute inset-0 bg-accent rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3" />
                    <div className="relative bg-card border-2 border-foreground/15 rounded-2xl p-6">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <div>
                          <h3 className="font-heading font-bold text-lg text-foreground">{job.role}</h3>
                          <p className="text-primary font-semibold">{job.company}</p>
                        </div>
                        <Badge variant="outline" className="w-fit mt-2 sm:mt-0">{job.period}</Badge>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {job.highlights.map((highlight, i) => <div key={i} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <CheckCircle className="w-4 h-4 text-accent" />
                            {highlight}
                          </div>)}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>)}
            </div>
          </div>
        </section>

        {/* Industries Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <ScrollReveal>
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold mb-8 text-foreground text-center">
                  🏭 Industries & Domains
                </h2>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {["🎮 Web3 & Gaming", "💰 FinTech", "🏗️ Digital Twins", "📱 Mobile Apps", "🌐 SaaS Platforms", "🔒 Security Tools", "🛒 E-commerce", "🤖 3D Applications"].map((industry, index) => <div key={index} className="bg-card border-2 border-foreground/10 rounded-xl p-4 text-center font-medium text-sm">
                      {industry}
                    </div>)}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <ScrollReveal>
              <div className="text-center mb-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold mb-4 text-foreground">
                  ❓ Frequently Asked Questions
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Common questions about my QA engineering experience and availability.
                </p>
              </div>
            </ScrollReveal>

            <div className="max-w-3xl mx-auto">
              <ScrollReveal delay={100}>
                <Accordion type="single" collapsible className="space-y-3 sm:space-y-4">
                  <AccordionItem value="experience" className="bg-card border-2 border-foreground/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 data-[state=open]:shadow-lg transition-shadow">
                    <AccordionTrigger className="font-heading font-bold text-left hover:no-underline py-4 sm:py-5 text-sm sm:text-base">
                      What is your experience with test automation?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 sm:pb-5 text-sm sm:text-base">
                      I have 4+ years of experience with test automation, specializing in Playwright and PyTest. 
                      I've built comprehensive automation frameworks from scratch, implemented CI/CD pipelines with 
                      Azure DevOps and GitHub Actions, and created end-to-end test suites for web applications, 
                      APIs, and 3D applications.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="remote" className="bg-card border-2 border-foreground/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 data-[state=open]:shadow-lg transition-shadow">
                    <AccordionTrigger className="font-heading font-bold text-left hover:no-underline py-4 sm:py-5 text-sm sm:text-base">
                      Are you available for remote work?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 sm:pb-5 text-sm sm:text-base">
                      Yes! I'm fully available for remote work and have extensive experience working with distributed 
                      teams across different time zones. I'm also open to hybrid arrangements in Sarajevo or occasional 
                      travel for on-site meetings if required.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="security" className="bg-card border-2 border-foreground/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 data-[state=open]:shadow-lg transition-shadow">
                    <AccordionTrigger className="font-heading font-bold text-left hover:no-underline py-4 sm:py-5 text-sm sm:text-base">
                      Do you have experience with security testing?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 sm:pb-5 text-sm sm:text-base">
                      Yes, I have hands-on experience with security testing tools like OWASP ZAP and Burp Suite. 
                      I've conducted penetration testing, vulnerability assessments, and implemented security-focused 
                      testing practices in CI/CD pipelines. I also hold certifications in cybersecurity fundamentals.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="availability" className="bg-card border-2 border-foreground/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 data-[state=open]:shadow-lg transition-shadow">
                    <AccordionTrigger className="font-heading font-bold text-left hover:no-underline py-4 sm:py-5 text-sm sm:text-base">
                      What is your availability and notice period?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 sm:pb-5 text-sm sm:text-base">
                      I'm currently available for new opportunities. For contract work, I can typically start within 
                      1-2 weeks. For full-time positions, my availability depends on current commitments but I'm 
                      flexible and open to discussing start dates that work for both parties.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="industries" className="bg-card border-2 border-foreground/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 data-[state=open]:shadow-lg transition-shadow">
                    <AccordionTrigger className="font-heading font-bold text-left hover:no-underline py-4 sm:py-5 text-sm sm:text-base">
                      What industries have you worked in?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 sm:pb-5 text-sm sm:text-base">
                      I've worked across diverse industries including FinTech, Web3/Gaming, Digital Twins, SaaS platforms, 
                      and 3D applications. This varied experience allows me to quickly adapt to new domains and understand 
                      industry-specific requirements and compliance standards.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="rates" className="bg-card border-2 border-foreground/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 data-[state=open]:shadow-lg transition-shadow">
                    <AccordionTrigger className="font-heading font-bold text-left hover:no-underline py-4 sm:py-5 text-sm sm:text-base">
                      What are your contract rates?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 sm:pb-5 text-sm sm:text-base">
                      My rates depend on the project scope, duration, and specific requirements. I offer competitive 
                      rates for both hourly and fixed-price engagements. Please contact me directly to discuss your 
                      project needs and receive a personalized quote.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </ScrollReveal>
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold mb-4 text-foreground">
                  🤝 Let's Work Together
                </h2>
                <p className="text-muted-foreground mb-8">
                  Looking for a dedicated QA Engineer who can ensure your software meets the highest 
                  quality standards? I'm available for full-time positions, contract work, and remote roles.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                  <Button size="lg" className="font-heading font-bold rounded-full border-2 border-foreground/20 shadow-cartoon hover:shadow-lg hover:-translate-y-1 transition-all" asChild>
                    <a href="mailto:semirfsk@gmail.com?subject=Job%20Opportunity%20for%20QA%20Engineer">
                      <Mail className="w-5 h-5" />
                      Contact Me
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" className="font-heading font-bold rounded-full border-2 border-foreground/20 bg-card shadow-cartoon" asChild>
                    <a href="https://linkedin.com/in/semir-kahvedžić-469482238" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-5 h-5" />
                      View LinkedIn
                    </a>
                  </Button>
                </div>

                <p className="text-sm text-muted-foreground">
                  ✅ Available for full-time or contract • 🌍 Remote-friendly • 📍 Sarajevo hybrid
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <Footer />
      </main>
    </>;
};
export default QAEngineerSarajevo;