import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, ArrowRight, ChevronLeft, ChevronRight, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Blog = () => {
  const posts = [
    {
      slug: "how-qa-background-helps-build-applications-from-scratch",
      title: "How My QA Background Helps Me Build Applications From Scratch",
      excerpt: "Moving from QA into development: how years of breaking other people's code became an advantage when building backend and frontend apps from the first line.",
      date: "September 21, 2026",
      readTime: "6 min read",
      tags: ["QA to Developer", "Software Development", "Career Growth"]
    },
    {
      slug: "claude-code-jira-slack-mcp-workflow",
      title: "Claude Code + Jira + Slack MCP: How It Works and Why It Matters",
      excerpt: "How Claude Code connects to Jira and Slack via MCP connectors, what each integration unlocks, and why it transforms a developer and QA workflow.",
      date: "May 19, 2026",
      readTime: "9 min read",
      tags: ["Claude Code", "MCP Connectors", "Developer Workflow"]
    },
    {
      slug: "how-vibe-coding-affects-developers-and-qa",
      title: "How Vibe Coding Affects Developers and Its Impact on QA",
      excerpt: "Vibe coding is changing how developers ship software - faster prototypes, looser specs, and a flood of AI-generated code. Here's what it means for engineers and QA teams.",
      date: "April 25, 2026",
      readTime: "8 min read",
      tags: ["Vibe Coding", "AI & Developers", "QA Engineering"]
    },
    {
      slug: "human-skills-are-the-new-tech-skills",
      title: "Human Skills Are the New Tech Skills in 2026",
      excerpt: "Why critical thinking, communication, and empathy matter more than coding in the age of AI. The real advantage is how well you think.",
      date: "April 13, 2026",
      readTime: "6 min read",
      tags: ["Human Skills", "AI & Future", "Career Growth"]
    },
    {
      slug: "qa-positions-explained-complete-guide",
      title: "All QA Positions Explained: A Complete Guide to Quality Assurance Roles",
      excerpt: "Explore every QA position from Manual Tester to QA Director. Learn what each role does, required skills, and how to choose the right QA career path.",
      date: "April 7, 2026",
      readTime: "12 min read",
      tags: ["QA Roles", "Career Guide", "Testing Careers"]
    },
    {
      slug: "qa-game-testing-guide",
      title: "QA Game Testing - What I Learned Testing 3D Experiences Across Platforms",
      excerpt: "A personal take on QA game testing - from testing 3D showrooms, museums, and old-timer racing for Roarington to cross-platform challenges and how traditional QA skills translate.",
      date: "March 26, 2026",
      readTime: "10 min read",
      tags: ["Game Testing", "QA Engineering", "Cross-Platform"]
    },
    {
      slug: "qa-engineer-career-path-salary-guide-2026",
      title: "QA Engineer Career Path & Salary Guide 2026",
      excerpt: "From junior to lead QA - explore career paths, salary benchmarks, must-have skills, certifications, and actionable tips to grow your QA career in 2026.",
      date: "March 25, 2026",
      readTime: "11 min read",
      tags: ["QA Career", "Salary Guide", "Career Growth"]
    },
    {
      slug: "building-code-eleven-studio",
      title: "Building Code Eleven: A Creative Software Studio",
      excerpt: "How we built Code Eleven Studio - a creative software company focused on premium digital products, full-stack development, and technical excellence.",
      date: "March 20, 2026",
      readTime: "9 min read",
      tags: ["Software Studio", "Entrepreneurship", "Full-Stack"]
    },
    {
      slug: "k6-load-testing-guide",
      title: "k6 Load Testing Guide: Scripts, Thresholds & CI/CD",
      excerpt: "Learn how to use k6 for load testing - write test scripts, set thresholds, analyze results, and integrate into CI/CD pipelines.",
      date: "March 7, 2026",
      readTime: "10 min read",
      tags: ["k6", "Load Testing", "Performance"]
    },
    {
      slug: "mobile-app-testing-guide",
      title: "Mobile App Testing Guide: Strategies, Tools & Real-World Workflows",
      excerpt: "Complete guide to mobile app testing - from Appium and BrowserStack to real device testing, responsive checks, and CI/CD integration for Android and iOS.",
      date: "March 4, 2026",
      readTime: "11 min read",
      tags: ["Mobile Testing", "Appium", "BrowserStack"]
    },
    {
      slug: "ai-testing-qa-engineer-guide-2026",
      title: "AI Testing in 2026: How AI Helps QA Engineers (And What Happens If You Ignore It)",
      excerpt: "Learn how AI is transforming QA testing - from AI-powered test generation to self-healing locators. What happens if QA engineers don't adapt?",
      date: "February 25, 2026",
      readTime: "10 min read",
      tags: ["AI Testing", "QA Engineering", "Automation"]
    },
    {
      slug: "consent-mode-v2-gtm-analytics-guide",
      title: "Consent Mode v2: GTM, Google Analytics & Search Console Guide",
      excerpt: "Complete guide to implementing Google Consent Mode v2 with Google Tag Manager, Analytics 4, and Search Console for GDPR compliance.",
      date: "February 23, 2026",
      readTime: "11 min read",
      tags: ["Consent Mode", "GTM", "Google Analytics"]
    },
    {
      slug: "performance-testing-guide-tools-workflow",
      title: "Performance Testing Guide: Tools, Workflow & Best Practices",
      excerpt: "Complete guide to performance testing - learn load testing, stress testing, and benchmarking with tools like k6, JMeter, and Lighthouse.",
      date: "February 18, 2026",
      readTime: "10 min read",
      tags: ["Performance Testing", "Load Testing", "QA Tools"]
    },
    {
      slug: "why-seo-matters-for-your-website",
      title: "Why SEO Matters: A Developer's Guide to Search Engine Optimization",
      excerpt: "Learn why SEO is critical for your website's success. Practical tips on technical SEO, structured data, Core Web Vitals, and boosting organic traffic.",
      date: "February 18, 2026",
      readTime: "9 min read",
      tags: ["SEO", "Web Development", "Technical SEO"]
    },
    {
      slug: "sonarqube-code-quality-testing-guide",
      title: "SonarQube Code Quality Testing Guide for QA Teams",
      excerpt: "Learn how to use SonarQube for static code analysis, quality gates, and continuous inspection to catch bugs before production.",
      date: "February 10, 2026",
      readTime: "11 min read",
      tags: ["SonarQube", "Code Quality", "Static Analysis"]
    },
    {
      slug: "zap-pentesting-guide-qa-engineers",
      title: "ZAP Pentesting Guide for QA Engineers",
      excerpt: "Learn how to use ZAP for web application penetration testing with setup, scanning techniques, and CI/CD integration.",
      date: "February 5, 2026",
      readTime: "10 min read",
      tags: ["ZAP", "Pentesting", "Security"]
    },
    {
      slug: "how-i-test-web-apps-qa-engineer-sarajevo",
      title: "How I Test Web Apps as a QA Engineer in Sarajevo",
      excerpt: "A behind-the-scenes look at my QA testing workflow, tools, and methodologies I use to ensure web applications meet the highest quality standards.",
      date: "January 20, 2026",
      readTime: "8 min read",
      tags: ["QA Testing", "Web Apps", "Sarajevo"]
    },
    {
      slug: "playwright-automation-testing-example",
      title: "Playwright Automation Testing Example (Real Test Framework)",
      excerpt: "Step-by-step guide to building a real Playwright test automation framework with practical examples, best practices, and CI/CD integration.",
      date: "January 15, 2026",
      readTime: "12 min read",
      tags: ["Playwright", "Automation", "TypeScript"]
    },
    {
      slug: "manual-testing-checklist-web-apps",
      title: "Manual Testing Checklist for Web Apps (QA Workflow)",
      excerpt: "A comprehensive manual testing checklist covering functional testing, UI/UX validation, cross-browser testing, and more for web applications.",
      date: "January 10, 2026",
      readTime: "10 min read",
      tags: ["Manual Testing", "Checklist", "QA Workflow"]
    }
  ];

  const POSTS_PER_PAGE = 8;
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(posts.length / POSTS_PER_PAGE);
  const paginatedPosts = posts.slice((currentPage - 1) * POSTS_PER_PAGE, currentPage * POSTS_PER_PAGE);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <Helmet>
        <title>QA Testing Blog - Tutorials & Tips | Semir K.</title>
        <meta name="description" content="QA testing blog with practical tips, Playwright automation tutorials, manual testing checklists & QA best practices from a Sarajevo-based engineer." />
        <link rel="canonical" href="https://portfoliosemir.com/blog" />
        <meta property="og:title" content="QA Testing Blog | Tips, Tutorials & Best Practices" />
        <meta property="og:description" content="Practical QA testing tips, Playwright automation tutorials, and software quality assurance best practices." />
        <meta property="og:url" content="https://portfoliosemir.com/blog" />
        <meta property="og:type" content="website" />
        <meta name="twitter:title" content="QA Testing Blog | Tips, Tutorials & Best Practices" />
        <meta name="twitter:description" content="Practical QA testing tips, Playwright automation tutorials, and software quality assurance best practices." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "name": "QA Testing Blog by Semir Kahvedžić",
            "description": "QA testing blog with practical tips, tutorials, and best practices",
            "url": "https://portfoliosemir.com/blog",
            "author": {
              "@type": "Person",
              "name": "Semir Kahvedžić",
              "jobTitle": "QA Engineer",
              "url": "https://portfoliosemir.com"
            },
            "blogPost": posts.map(post => ({
              "@type": "BlogPosting",
              "headline": post.title,
              "description": post.excerpt,
              "url": `https://portfoliosemir.com/blog/${post.slug}`,
              "author": {
                "@type": "Person",
                "name": "Semir Kahvedžić"
              }
            }))
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://portfoliosemir.com/" },
              { "@type": "ListItem", "position": 2, "name": "Blog" }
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
                📝 QA Testing <span className="gradient-text">Blog</span>
              </h1>
              
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl">
                Practical tips, tutorials, and insights on software testing, automation,
                and quality assurance from my experience as a QA Engineer in Sarajevo.
              </p>
            </ScrollReveal>
          </div>
        </section>

        {/* Blog Posts */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-4xl mx-auto space-y-5 sm:space-y-8">
              {paginatedPosts.map((post, index) => (
                <ScrollReveal key={post.slug} delay={index * 100} direction="up">
                  <Link to={`/blog/${post.slug}`} className="block group">
                    <article className="relative">
                      <div className="absolute inset-0 bg-primary rounded-2xl translate-x-2 translate-y-2 transition-transform group-hover:translate-x-3 group-hover:translate-y-3" />
                      <div className="relative bg-card border-2 border-foreground/15 rounded-2xl p-4 sm:p-6 md:p-8 transition-shadow group-hover:shadow-lg">
                        <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
                          {post.tags.map(tag => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                        
                        <h2 className="text-base sm:text-xl md:text-2xl font-heading font-bold mb-2 sm:mb-3 text-foreground group-hover:text-primary transition-colors">
                          {post.title}
                        </h2>
                        
                        <p className="text-muted-foreground mb-4">
                          {post.excerpt}
                        </p>
                        
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
                          <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                              <span className="hidden sm:inline">{post.date}</span>
                              <span className="sm:hidden">{post.date.replace('January', 'Jan')}</span>
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3 sm:w-4 sm:h-4" />
                              {post.readTime}
                            </span>
                          </div>
                          
                          <span className="flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                            Read more
                            <ArrowRight className="w-4 h-4" />
                          </span>
                        </div>
                      </div>
                    </article>
                  </Link>
                </ScrollReveal>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="rounded-full"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <Button
                    key={page}
                    variant={page === currentPage ? "default" : "outline"}
                    size="icon"
                    onClick={() => handlePageChange(page)}
                    className="rounded-full font-heading font-bold"
                    aria-label={`Page ${page}`}
                    aria-current={page === currentPage ? "page" : undefined}
                  >
                    {page}
                  </Button>
                ))}

                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="rounded-full"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
};

export default Blog;