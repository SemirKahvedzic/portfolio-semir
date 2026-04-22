import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ArrowRight, CheckCircle, FileText, Bug, Zap, Settings, TestTube, Code, Mail, Linkedin, Calendar, MapPin, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
const QATestingSarajevo = () => {
  const services = [{
    icon: <TestTube className="w-6 h-6" />,
    title: "Manual Testing",
    description: "Comprehensive exploratory and scripted testing to find bugs before your users do.",
    deliverables: ["Test case documentation", "Bug reports with reproduction steps", "Test coverage analysis"]
  }, {
    icon: <Code className="w-6 h-6" />,
    title: "Automation Testing (Playwright)",
    description: "End-to-end test automation using Playwright, Python & TypeScript.",
    deliverables: ["Automation test suite setup", "CI/CD integration", "Maintenance & support"]
  }, {
    icon: <Zap className="w-6 h-6" />,
    title: "API Testing (Postman)",
    description: "REST API testing, validation, and documentation using Postman collections.",
    deliverables: ["API test collection", "Environment configuration", "Performance baseline"]
  }, {
    icon: <Settings className="w-6 h-6" />,
    title: "Regression Testing",
    description: "Systematic regression testing to ensure new changes don't break existing functionality.",
    deliverables: ["Regression test suite", "Release validation reports", "Risk assessment"]
  }, {
    icon: <FileText className="w-6 h-6" />,
    title: "Test Case Writing & Bug Reporting",
    description: "Professional test documentation and detailed bug reports following industry standards.",
    deliverables: ["Test plan document", "Detailed test cases", "Bug tracking setup"]
  }, {
    icon: <Bug className="w-6 h-6" />,
    title: "QA Process Setup",
    description: "Establish QA workflows, tools, and best practices for your team.",
    deliverables: ["QA strategy document", "Tool recommendations", "Team training"]
  }];
  return <>
      <Helmet>
        <title>QA Testing Services in Sarajevo | Manual & Automation QA - Semir Kahvedžić</title>
        <meta name="description" content="Professional QA testing in Sarajevo. Manual testing, Playwright automation, API testing & QA process setup for your web and mobile apps." />
        <link rel="canonical" href="https://portfoliosemir.com/qa-testing-sarajevo" />
        <meta property="og:title" content="QA Testing Services in Sarajevo | Manual & Automation QA" />
        <meta property="og:description" content="Professional QA testing services in Sarajevo. Manual testing, Playwright automation, API testing, and complete QA solutions for your projects." />
        <meta property="og:url" content="https://portfoliosemir.com/qa-testing-sarajevo" />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content="QA Testing Services in Sarajevo | Manual & Automation QA" />
        <meta name="twitter:description" content="Professional QA testing services in Sarajevo. Manual testing, Playwright automation, API testing, and complete QA solutions." />
        <script type="application/ld+json">
          {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          "name": "QA Testing Services Sarajevo - Semir Kahvedžić",
          "description": "Professional QA testing services including manual testing, automation testing with Playwright, API testing, and QA process setup.",
          "url": "https://portfoliosemir.com/qa-testing-sarajevo",
          "provider": {
            "@type": "Person",
            "name": "Semir Kahvedžić",
            "jobTitle": "QA Engineer",
            "url": "https://portfoliosemir.com"
          },
          "areaServed": {
            "@type": "City",
            "name": "Sarajevo"
          },
          "serviceType": ["Manual Testing", "Automation Testing", "API Testing", "Regression Testing", "QA Process Setup"],
          "offers": {
            "@type": "Offer",
            "availability": "https://schema.org/InStock"
          }
        })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [{
            "@type": "Question",
            "name": "What types of QA testing services do you offer?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "I offer comprehensive QA services including manual testing, automation testing with Playwright, API testing with Postman, regression testing, test case writing, bug reporting, and QA process setup for teams."
            }
          }, {
            "@type": "Question",
            "name": "How much do your QA testing services cost?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Pricing depends on project scope, complexity, and duration. I offer flexible engagement models including hourly rates, fixed-price projects, and retainer agreements. Contact me for a personalized quote based on your specific needs."
            }
          }, {
            "@type": "Question",
            "name": "Do you work with clients outside of Sarajevo?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes! While I'm based in Sarajevo, I work with clients worldwide. I have extensive experience collaborating with remote teams across different time zones and can adapt to your preferred communication methods and work hours."
            }
          }, {
            "@type": "Question",
            "name": "What is your typical turnaround time for testing projects?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Turnaround time varies based on project scope. Small testing sprints can be completed within 1-2 weeks, while larger automation projects may take 4-8 weeks. I provide detailed timelines during project planning."
            }
          }, {
            "@type": "Question",
            "name": "What deliverables will I receive?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Depending on the service, deliverables include test plans, detailed test cases, comprehensive bug reports with reproduction steps, automation test suites with documentation, CI/CD integration, and final test summary reports."
            }
          }, {
            "@type": "Question",
            "name": "Can you help set up QA processes for my team?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Absolutely! I offer QA consulting services including process setup, tool selection and configuration, best practices training, and documentation. I can help establish testing workflows that scale with your team."
            }
          }]
        })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://portfoliosemir.com/" },
              { "@type": "ListItem", "position": 2, "name": "QA Testing Services" }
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
              <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6">
                <ArrowLeft className="w-4 h-4" />
                Back to Portfolio
              </Link>
              
              
              
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-6 text-foreground">
                QA Testing Services in <span className="gradient-text">Sarajevo</span>
              </h1>
              
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-muted-foreground max-w-3xl mb-6 sm:mb-8">
                QA Engineer based in Sarajevo, available for freelance QA testing projects.
                I help startups and businesses deliver bug-free software with comprehensive
                manual testing, automation testing (Playwright), and quality assurance consulting.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <Button size="lg" className="font-heading font-bold rounded-full border-2 border-foreground/20 shadow-cartoon hover:shadow-lg hover:-translate-y-1 transition-all" asChild>
                  <a href="mailto:semirfsk@gmail.com?subject=QA%20Testing%20Project%20Inquiry">
                    <Mail className="w-5 h-5" />
                    Request QA Help
                  </a>
                </Button>
                <Button variant="outline" size="lg" className="font-heading font-bold rounded-full border-2 border-foreground/20 bg-card shadow-cartoon hover:shadow-lg hover:-translate-y-1 transition-all" asChild>
                  <a href="https://cal.com/semir-kahvedzic-kmfakz" target="_blank" rel="noopener noreferrer">
                    <Calendar className="w-5 h-5" />
                    Book a Call
                  </a>
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <ScrollReveal>
              <div className="text-center mb-12">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold mb-4 text-foreground">
                  🛠️ QA Services & Deliverables
                </h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Comprehensive software testing services to ensure your application meets the highest quality standards.
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service, index) => <ScrollReveal key={index} delay={index * 100} direction="up">
                  <div className="relative group h-full">
                    <div className="absolute inset-0 bg-primary rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3" />
                    <div className="relative bg-card border-2 border-foreground/15 rounded-2xl p-6 h-full">
                      <div className="w-12 h-12 bg-primary/15 rounded-xl flex items-center justify-center text-primary mb-4">
                        {service.icon}
                      </div>
                      <h3 className="font-heading font-bold text-lg mb-2 text-foreground">{service.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{service.description}</p>
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-foreground uppercase tracking-wider">Deliverables:</p>
                        {service.deliverables.map((item, i) => <div key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <CheckCircle className="w-4 h-4 text-accent flex-shrink-0" />
                            {item}
                          </div>)}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>)}
            </div>
          </div>
        </section>

        {/* Why Choose Me Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6">
            <ScrollReveal>
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold mb-8 text-foreground text-center">
                  💪 Why Choose My QA Services?
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {["4+ years of professional QA experience", "Expertise in web, mobile & 3D app testing", "Security testing with OWASP ZAP & SonarQube", "Test automation with Playwright & Python", "Clear communication & detailed reporting", "Flexible engagement models", "Experience with startups and enterprises", "Based in Sarajevo, available remotely"].map((item, index) => <div key={index} className="flex items-center gap-3 bg-card border-2 border-foreground/10 rounded-xl p-4">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground font-medium">{item}</span>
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
                  Common questions about my QA testing services and how I can help your project.
                </p>
              </div>
            </ScrollReveal>

            <div className="max-w-3xl mx-auto">
              <ScrollReveal delay={100}>
                <Accordion type="single" collapsible className="space-y-3 sm:space-y-4">
                  <AccordionItem value="services" className="bg-card border-2 border-foreground/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 data-[state=open]:shadow-lg transition-shadow">
                    <AccordionTrigger className="font-heading font-bold text-left hover:no-underline py-4 sm:py-5 text-sm sm:text-base">
                      What types of QA testing services do you offer?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 sm:pb-5 text-sm sm:text-base">
                      I offer comprehensive QA services including manual testing, automation testing with Playwright, 
                      API testing with Postman, regression testing, test case writing, bug reporting, and QA process 
                      setup for teams.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="pricing" className="bg-card border-2 border-foreground/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 data-[state=open]:shadow-lg transition-shadow">
                    <AccordionTrigger className="font-heading font-bold text-left hover:no-underline py-4 sm:py-5 text-sm sm:text-base">
                      How much do your QA testing services cost?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 sm:pb-5 text-sm sm:text-base">
                      Pricing depends on project scope, complexity, and duration. I offer flexible engagement models 
                      including hourly rates, fixed-price projects, and retainer agreements. Contact me for a 
                      personalized quote based on your specific needs.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="remote" className="bg-card border-2 border-foreground/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 data-[state=open]:shadow-lg transition-shadow">
                    <AccordionTrigger className="font-heading font-bold text-left hover:no-underline py-4 sm:py-5 text-sm sm:text-base">
                      Do you work with clients outside of Sarajevo?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 sm:pb-5 text-sm sm:text-base">
                      Yes! While I'm based in Sarajevo, I work with clients worldwide. I have extensive experience 
                      collaborating with remote teams across different time zones and can adapt to your preferred 
                      communication methods and work hours.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="turnaround" className="bg-card border-2 border-foreground/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 data-[state=open]:shadow-lg transition-shadow">
                    <AccordionTrigger className="font-heading font-bold text-left hover:no-underline py-4 sm:py-5 text-sm sm:text-base">
                      What is your typical turnaround time for testing projects?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 sm:pb-5 text-sm sm:text-base">
                      Turnaround time varies based on project scope. Small testing sprints can be completed within 
                      1-2 weeks, while larger automation projects may take 4-8 weeks. I provide detailed timelines 
                      during project planning.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="deliverables" className="bg-card border-2 border-foreground/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 data-[state=open]:shadow-lg transition-shadow">
                    <AccordionTrigger className="font-heading font-bold text-left hover:no-underline py-4 sm:py-5 text-sm sm:text-base">
                      What deliverables will I receive?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 sm:pb-5 text-sm sm:text-base">
                      Depending on the service, deliverables include test plans, detailed test cases, comprehensive 
                      bug reports with reproduction steps, automation test suites with documentation, CI/CD integration, 
                      and final test summary reports.
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="consulting" className="bg-card border-2 border-foreground/10 rounded-xl sm:rounded-2xl px-4 sm:px-6 data-[state=open]:shadow-lg transition-shadow">
                    <AccordionTrigger className="font-heading font-bold text-left hover:no-underline py-4 sm:py-5 text-sm sm:text-base">
                      Can you help set up QA processes for my team?
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pb-4 sm:pb-5 text-sm sm:text-base">
                      Absolutely! I offer QA consulting services including process setup, tool selection and 
                      configuration, best practices training, and documentation. I can help establish testing 
                      workflows that scale with your team.
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <ScrollReveal>
              <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-bold mb-4 text-foreground">
                  🚀 Ready to Ship Quality Software?
                </h2>
                <p className="text-muted-foreground mb-8">
                  Let's discuss your project and find the best QA solution for your needs. 
                  Whether it's a one-time testing sprint or ongoing quality assurance support.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="font-heading font-bold rounded-full border-2 border-foreground/20 shadow-cartoon hover:shadow-lg hover:-translate-y-1 transition-all" asChild>
                    <a href="mailto:semirfsk@gmail.com?subject=QA%20Project%20Details">
                      <Mail className="w-5 h-5" />
                      Send Project Details
                    </a>
                  </Button>
                  <Button variant="outline" size="lg" className="font-heading font-bold rounded-full border-2 border-foreground/20 bg-card shadow-cartoon" asChild>
                    <a href="https://linkedin.com/in/semir-kahvedžić-469482238" target="_blank" rel="noopener noreferrer">
                      <Linkedin className="w-5 h-5" />
                      Connect on LinkedIn
                    </a>
                  </Button>
                </div>
                
                <p className="mt-8 text-sm text-muted-foreground text-center">
                  <MapPin className="w-4 h-4 inline-block align-middle mr-1" />
                  <span className="align-middle">Based in Sarajevo, Bosnia • Available worldwide remotely</span>
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <Footer />
      </main>
    </>;
};
export default QATestingSarajevo;