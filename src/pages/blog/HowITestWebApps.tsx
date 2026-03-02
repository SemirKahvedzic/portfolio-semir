import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";

const HowITestWebApps = () => {
  return (
    <>
      <Helmet>
        <title>How I Test Web Apps as a QA Engineer in Sarajevo | Semir Kahvedžić</title>
        <meta name="description" content="Learn my complete QA testing workflow for web applications. From test planning to bug reporting, discover how a Sarajevo-based QA Engineer ensures software quality." />
        <link rel="canonical" href="https://portfoliosemir.com/blog/how-i-test-web-apps-qa-engineer-sarajevo" />
        <meta property="og:title" content="How I Test Web Apps as a QA Engineer in Sarajevo" />
        <meta property="og:description" content="Learn my complete QA testing workflow for web applications. From test planning to bug reporting." />
        <meta property="og:url" content="https://portfoliosemir.com/blog/how-i-test-web-apps-qa-engineer-sarajevo" />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content="How I Test Web Apps as a QA Engineer in Sarajevo" />
        <meta name="twitter:description" content="Learn my complete QA testing workflow for web applications." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "How I Test Web Apps as a QA Engineer in Sarajevo",
            "description": "Learn my complete QA testing workflow for web applications.",
            "author": {
              "@type": "Person",
              "name": "Semir Kahvedžić",
              "jobTitle": "QA Engineer",
              "url": "https://portfoliosemir.com/qa-engineer-sarajevo"
            },
            "publisher": {
              "@type": "Person",
              "name": "Semir Kahvedžić",
              "url": "https://portfoliosemir.com"
            },
            "datePublished": "2026-01-20",
            "dateModified": "2026-01-20",
            "url": "https://portfoliosemir.com/blog/how-i-test-web-apps-qa-engineer-sarajevo",
            "image": "https://portfoliosemir.com/og-image.png",
            "keywords": ["QA testing", "web apps", "software testing", "Sarajevo", "quality assurance"],
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://portfoliosemir.com/blog/how-i-test-web-apps-qa-engineer-sarajevo"
            }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://portfoliosemir.com/" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://portfoliosemir.com/blog" },
              { "@type": "ListItem", "position": 3, "name": "How I Test Web Apps" }
            ]
          })}
        </script>
      </Helmet>

      <main className="min-h-screen bg-background">
        <Navigation />
        
        {/* Hero Section */}
        <section className="pt-24 pb-12 md:pt-32 md:pb-16 bg-gradient-hero relative overflow-hidden">
          <div className="absolute inset-0 bg-pattern opacity-50" />
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <ScrollReveal>
              <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
              
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">QA Testing</Badge>
                <Badge variant="secondary">Web Apps</Badge>
                <Badge variant="secondary">Sarajevo</Badge>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-foreground">
                How I Test Web Apps as a QA Engineer in Sarajevo
              </h1>
              
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm sm:text-base text-muted-foreground">
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <User className="w-4 h-4" />
                  <Link to="/qa-engineer-sarajevo" className="hidden xs:inline hover:text-primary transition-colors">Semir Kahvedžić</Link>
                  <Link to="/qa-engineer-sarajevo" className="xs:hidden hover:text-primary transition-colors">S. Kahvedžić</Link>
                </span>
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <Calendar className="w-4 h-4" />
                  <span className="hidden sm:inline">January 20, 2026</span>
                  <span className="sm:hidden">Jan 20, 2026</span>
                </span>
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <Clock className="w-4 h-4" />
                  8 min
                </span>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Article Content */}
        <article className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto prose prose-lg dark:prose-invert">
              <ScrollReveal>
                <p className="lead text-xl text-muted-foreground mb-8">
                  As a <Link to="/qa-engineer-sarajevo" className="text-primary hover:underline">QA Engineer based in Sarajevo</Link>, 
                  I've developed a systematic approach to testing web applications that ensures comprehensive coverage 
                  while maintaining efficiency. In this post, I'll walk you through my complete testing workflow.
                </p>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">1. Understanding the Requirements</h2>
                <p className="text-muted-foreground mb-4">
                  Before writing a single test case, I invest time in understanding what we're building. This involves:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li>Reviewing user stories and acceptance criteria</li>
                  <li>Participating in sprint planning and refinement sessions</li>
                  <li>Clarifying edge cases with developers and product owners</li>
                  <li>Documenting assumptions and constraints</li>
                </ul>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">2. Test Planning & Strategy</h2>
                <p className="text-muted-foreground mb-4">
                  Based on the requirements, I create a test plan that covers:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Functional testing:</strong> Does the feature work as expected?</li>
                  <li><strong>UI/UX testing:</strong> Is the interface intuitive and responsive?</li>
                  <li><strong>Cross-browser testing:</strong> Chrome, Firefox, Safari, Edge</li>
                  <li><strong>Mobile testing:</strong> Responsive design on various devices</li>
                  <li><strong>Performance baseline:</strong> Load times and responsiveness</li>
                </ul>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">3. My Testing Toolkit</h2>
                <p className="text-muted-foreground mb-4">
                  Here are the tools I use daily for <Link to="/qa-testing-sarajevo" className="text-primary hover:underline">QA testing services</Link>:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <ul className="space-y-3 text-muted-foreground">
                    <li><strong>Test Management:</strong> Jira, TestRail, Azure Test Plans</li>
                    <li><strong>Automation:</strong> Playwright, Cypress, Selenium</li>
                    <li><strong>API Testing:</strong> Postman, REST Client</li>
                    <li><strong>Bug Tracking:</strong> Jira, Linear, GitHub Issues</li>
                    <li><strong>Security:</strong> OWASP ZAP, Burp Suite</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">4. Exploratory Testing</h2>
                <p className="text-muted-foreground mb-4">
                  Beyond scripted tests, I dedicate time to exploratory testing. This is where experience matters-knowing 
                  where bugs typically hide and thinking like a user who might do unexpected things.
                </p>
                <p className="text-muted-foreground mb-6">
                  I focus on edge cases, error handling, and the overall user experience that might not be covered 
                  by formal test cases.
                </p>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">5. Bug Reporting That Gets Fixed</h2>
                <p className="text-muted-foreground mb-4">
                  A good bug report is the difference between a quick fix and endless back-and-forth. My bug reports include:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li>Clear, descriptive title</li>
                  <li>Step-by-step reproduction steps</li>
                  <li>Expected vs. actual behavior</li>
                  <li>Screenshots or video recordings</li>
                  <li>Environment details (browser, OS, device)</li>
                  <li>Severity and priority assessment</li>
                </ul>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">6. Automation Integration</h2>
                <p className="text-muted-foreground mb-4">
                  For regression testing, I build automation suites using Playwright. Check out my 
                  <Link to="/blog/playwright-automation-testing-example" className="text-primary hover:underline"> Playwright automation guide</Link> for 
                  a detailed walkthrough of setting up a real test framework.
                </p>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">Conclusion</h2>
                <p className="text-muted-foreground mb-8">
                  Quality assurance isn't just about finding bugs-it's about preventing them and ensuring users have 
                  the best possible experience. If you're looking for professional QA testing services, I offer 
                  comprehensive <Link to="/qa-testing-sarajevo" className="text-primary hover:underline">QA testing services in Sarajevo</Link> and 
                  work with clients worldwide.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="bg-muted/30 border-2 border-foreground/10 rounded-2xl p-6 md:p-8 mt-12">
                  <h3 className="text-xl font-heading font-bold mb-4 text-foreground">Need QA Help?</h3>
                  <p className="text-muted-foreground mb-6">
                    Whether you need manual testing, automation setup, or QA consulting, I'm here to help ensure 
                    your software meets the highest quality standards.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild className="font-heading font-bold rounded-full">
                      <Link to="/qa-testing-sarajevo">View Services</Link>
                    </Button>
                    <Button variant="outline" asChild className="font-heading font-bold rounded-full">
                      <Link to="/qa-engineer-sarajevo">About Me</Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </article>

        <RelatedPosts currentSlug="how-i-test-web-apps-qa-engineer-sarajevo" />

        <Footer />
      </main>
    </>
  );
};

export default HowITestWebApps;