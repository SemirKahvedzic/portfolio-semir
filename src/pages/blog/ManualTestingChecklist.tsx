import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";

const ManualTestingChecklist = () => {
  const checklistSections = [
    {
      title: "Functional Testing",
      items: [
        "All form fields accept valid input correctly",
        "Form validation shows appropriate error messages",
        "All buttons and links work as expected",
        "CRUD operations (Create, Read, Update, Delete) function properly",
        "Search functionality returns accurate results",
        "Filters and sorting work correctly",
        "Pagination displays correct data",
        "File upload/download works for all supported formats"
      ]
    },
    {
      title: "UI/UX Testing",
      items: [
        "Layout matches the design specifications",
        "Fonts, colors, and spacing are consistent",
        "Images load correctly and have alt text",
        "Icons display properly",
        "Hover and focus states are visible",
        "Loading states and spinners appear",
        "Empty states have appropriate messages",
        "Error states are clear and helpful"
      ]
    },
    {
      title: "Responsive Design",
      items: [
        "Layout adapts correctly at mobile breakpoints",
        "Touch targets are large enough (min 44x44px)",
        "Navigation works on mobile (hamburger menu)",
        "Forms are usable on mobile devices",
        "Images scale appropriately",
        "Text remains readable at all sizes",
        "No horizontal scroll on mobile",
        "Modal/dialogs work on small screens"
      ]
    },
    {
      title: "Cross-Browser Testing",
      items: [
        "Chrome (latest version)",
        "Firefox (latest version)",
        "Safari (latest version)",
        "Edge (latest version)",
        "Test on actual devices when possible",
        "Check vendor-prefixed CSS properties",
        "Verify JavaScript functionality across browsers"
      ]
    },
    {
      title: "Accessibility Testing",
      items: [
        "Keyboard navigation works throughout",
        "Tab order is logical",
        "Screen reader announces content correctly",
        "Color contrast meets WCAG guidelines",
        "Focus indicators are visible",
        "ARIA labels present where needed",
        "Alt text for all images",
        "Form labels associated correctly"
      ]
    },
    {
      title: "Security Basics",
      items: [
        "HTTPS enforced on all pages",
        "Sensitive data not exposed in URLs",
        "Session expires after inactivity",
        "Password fields are masked",
        "CSRF protection in place",
        "Error messages don't reveal system info",
        "Input sanitization prevents XSS"
      ]
    }
  ];

  return (
    <>
      <Helmet>
        <title>Manual Testing Checklist for Web Apps (QA Workflow) | Semir Kahvedžić</title>
        <meta name="description" content="Comprehensive manual testing checklist for web applications. Covers functional testing, UI/UX, responsive design, cross-browser testing, accessibility, and security basics." />
        <link rel="canonical" href="https://portfoliosemir.com/blog/manual-testing-checklist-web-apps" />
        <meta property="og:title" content="Manual Testing Checklist for Web Apps (QA Workflow)" />
        <meta property="og:description" content="Comprehensive manual testing checklist for web applications covering all essential testing areas." />
        <meta property="og:url" content="https://portfoliosemir.com/blog/manual-testing-checklist-web-apps" />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content="Manual Testing Checklist for Web Apps (QA Workflow)" />
        <meta name="twitter:description" content="Comprehensive manual testing checklist for web applications." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "Manual Testing Checklist for Web Apps (QA Workflow)",
            "description": "Comprehensive manual testing checklist for web applications.",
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
            "datePublished": "2026-01-10",
            "dateModified": "2026-01-10",
            "url": "https://portfoliosemir.com/blog/manual-testing-checklist-web-apps",
            "image": "https://portfoliosemir.com/og-image.png",
            "keywords": ["manual testing", "testing checklist", "QA workflow", "web apps", "software testing"],
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://portfoliosemir.com/blog/manual-testing-checklist-web-apps"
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
              { "@type": "ListItem", "position": 3, "name": "Manual Testing Checklist for Web Apps" }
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
                <Badge variant="secondary">Manual Testing</Badge>
                <Badge variant="secondary">Checklist</Badge>
                <Badge variant="secondary">QA Workflow</Badge>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-foreground">
                Manual Testing Checklist for Web Apps (QA Workflow)
              </h1>
              
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm sm:text-base text-muted-foreground">
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <User className="w-4 h-4" />
                  <Link to="/qa-engineer-sarajevo" className="hidden xs:inline hover:text-primary transition-colors">Semir Kahvedžić</Link>
                  <Link to="/qa-engineer-sarajevo" className="xs:hidden hover:text-primary transition-colors">S. Kahvedžić</Link>
                </span>
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <Calendar className="w-4 h-4" />
                  <span className="hidden sm:inline">January 10, 2026</span>
                  <span className="sm:hidden">Jan 10, 2026</span>
                </span>
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <Clock className="w-4 h-4" />
                  10 min
                </span>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Article Content */}
        <article className="py-12 md:py-16 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto">
              <ScrollReveal>
                <p className="lead text-xl text-muted-foreground mb-8">
                  As a <Link to="/qa-engineer-sarajevo" className="text-primary hover:underline">QA Engineer</Link>, 
                  I've refined this manual testing checklist over years of testing web applications. Use this as your 
                  starting point and customize it based on your project's specific needs.
                </p>

                <p className="text-muted-foreground mb-8">
                  While automation is powerful (check out my <Link to="/blog/playwright-automation-testing-example" className="text-primary hover:underline">Playwright guide</Link>), 
                  manual testing remains essential for exploratory testing, usability evaluation, and catching issues 
                  that automation might miss.
                </p>
              </ScrollReveal>

              {/* Checklist Sections */}
              <div className="space-y-8 mt-12">
                {checklistSections.map((section, sectionIndex) => (
                  <ScrollReveal key={section.title} delay={sectionIndex * 100}>
                    <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                      <h2 className="text-xl md:text-2xl font-heading font-bold mb-6 text-foreground">
                        {section.title}
                      </h2>
                      <ul className="space-y-3">
                        {section.items.map((item, itemIndex) => (
                          <li key={itemIndex} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={300}>
                <div className="mt-12 prose prose-lg dark:prose-invert">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">How to Use This Checklist</h2>
                  <ol className="list-decimal pl-6 space-y-3 text-muted-foreground mb-8">
                    <li>Copy this checklist to your test management tool (Jira, TestRail, etc.)</li>
                    <li>Customize items based on your application's features</li>
                    <li>Add specific test data and expected results</li>
                    <li>Prioritize based on risk and user impact</li>
                    <li>Update regularly as your application evolves</li>
                  </ol>

                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">Tips for Effective Manual Testing</h2>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-8">
                    <li><strong>Think like a user:</strong> Consider real-world usage patterns</li>
                    <li><strong>Test edge cases:</strong> Empty inputs, maximum values, special characters</li>
                    <li><strong>Document everything:</strong> Screenshots, steps to reproduce, environment details</li>
                    <li><strong>Collaborate:</strong> Share findings with developers early</li>
                    <li><strong>Stay curious:</strong> Don't just follow the script-explore</li>
                  </ul>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={400}>
                <div className="bg-muted/30 border-2 border-foreground/10 rounded-2xl p-6 md:p-8 mt-12">
                  <h3 className="text-xl font-heading font-bold mb-4 text-foreground">Need Professional QA Testing?</h3>
                  <p className="text-muted-foreground mb-6">
                    I provide comprehensive <Link to="/qa-testing-sarajevo" className="text-primary hover:underline">QA testing services</Link> including 
                    manual testing, test case creation, and complete quality assurance for web applications.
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

        <RelatedPosts currentSlug="manual-testing-checklist-web-apps" />

        <Footer />
      </main>
    </>
  );
};

export default ManualTestingChecklist;