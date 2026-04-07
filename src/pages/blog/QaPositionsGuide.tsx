import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Calendar, Clock, User, Shield, Bug, Smartphone, Gauge, Lock, Brain, Gamepad2, Eye, Settings, Users, TestTube } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";

const QaPositionsGuide = () => {
  const postTitle = "All QA Positions Explained: A Complete Guide to Quality Assurance Roles";
  const postDescription = "Explore every QA position from Manual Tester to QA Director. Learn what each role does, required skills, and how to choose the right QA career path for you.";
  const postSlug = "qa-positions-explained-complete-guide";
  const postDate = "April 7, 2026";
  const postDateISO = "2026-04-07";

  const qaPositions = [
    {
      title: "Manual QA Tester",
      icon: Eye,
      description: "The foundation of quality assurance. Manual testers execute test cases by hand, explore applications for bugs, and verify that features work as expected from a user's perspective.",
      responsibilities: [
        "Execute manual test cases and document results",
        "Perform exploratory and ad-hoc testing",
        "Write detailed bug reports with reproduction steps",
        "Verify bug fixes and regression testing",
        "Collaborate with developers on issue resolution"
      ],
      skills: ["Attention to detail", "Bug tracking tools (Jira, Bugzilla)", "Test case writing", "Basic SQL", "Communication skills"],
      seniority: "Entry-level to Mid-level",
      experience: "0-2 years"
    },
    {
      title: "QA Automation Engineer",
      icon: Settings,
      description: "Automation engineers write code to test code. They build and maintain automated test suites that run continuously, catching regressions faster than any human could.",
      responsibilities: [
        "Design and develop automated test frameworks",
        "Write and maintain automated test scripts",
        "Integrate tests into CI/CD pipelines",
        "Analyze test results and report failures",
        "Evaluate and adopt new testing tools"
      ],
      skills: ["Programming (TypeScript, Python, Java)", "Playwright, Cypress, or Selenium", "CI/CD (GitHub Actions, Jenkins)", "API testing", "Git version control"],
      seniority: "Mid-level to Senior",
      experience: "2-5 years"
    },
    {
      title: "Performance QA Engineer",
      icon: Gauge,
      description: "Performance engineers ensure applications can handle real-world load. They design stress tests, identify bottlenecks, and work with developers to optimize response times and resource usage.",
      responsibilities: [
        "Design and execute load, stress, and endurance tests",
        "Analyze performance metrics and identify bottlenecks",
        "Monitor application performance under various conditions",
        "Create performance benchmarks and SLAs",
        "Recommend infrastructure and code optimizations"
      ],
      skills: ["k6, JMeter, or Gatling", "APM tools (Grafana, Datadog)", "Server monitoring", "Database performance tuning", "Network protocols (HTTP, WebSocket)"],
      seniority: "Mid-level to Senior",
      experience: "3-6 years"
    },
    {
      title: "Security QA Engineer (Pentester)",
      icon: Lock,
      description: "Security testers think like hackers. They probe applications for vulnerabilities, from SQL injection to XSS, ensuring that user data and systems remain protected.",
      responsibilities: [
        "Perform penetration testing and vulnerability assessments",
        "Test authentication and authorization mechanisms",
        "Validate data encryption and secure communication",
        "Review security configurations and compliance",
        "Document findings and recommend remediation"
      ],
      skills: ["OWASP Top 10", "ZAP, Burp Suite", "Security protocols (OAuth, JWT)", "Network security fundamentals", "Compliance standards (GDPR, SOC 2)"],
      seniority: "Mid-level to Senior",
      experience: "3-7 years"
    },
    {
      title: "Mobile QA Engineer",
      icon: Smartphone,
      description: "Mobile testers specialize in iOS and Android applications. They deal with device fragmentation, OS-specific behaviors, gestures, and the unique challenges of mobile platforms.",
      responsibilities: [
        "Test on real devices and emulators/simulators",
        "Validate responsive design and touch interactions",
        "Test app permissions, notifications, and deep links",
        "Perform compatibility testing across OS versions",
        "Automate mobile tests with Appium or Detox"
      ],
      skills: ["Appium, Detox, or Espresso/XCUITest", "BrowserStack / Sauce Labs", "iOS & Android ecosystems", "Mobile-specific testing patterns", "Network condition testing"],
      seniority: "Mid-level",
      experience: "2-5 years"
    },
    {
      title: "API QA Engineer",
      icon: TestTube,
      description: "API testers validate the backbone of modern applications. They ensure endpoints return correct data, handle edge cases gracefully, and maintain contracts between services.",
      responsibilities: [
        "Test RESTful and GraphQL APIs",
        "Validate request/response schemas and status codes",
        "Test error handling and edge cases",
        "Perform contract testing between microservices",
        "Automate API test suites with Postman or code"
      ],
      skills: ["Postman, Insomnia, or REST clients", "JSON/XML schema validation", "HTTP methods and status codes", "Database querying (SQL)", "Programming for API automation"],
      seniority: "Mid-level",
      experience: "2-4 years"
    },
    {
      title: "QA Game Tester",
      icon: Gamepad2,
      description: "Game testers ensure interactive experiences work flawlessly. From 3D rendering to physics engines and cross-platform compatibility, this role blends creativity with technical precision.",
      responsibilities: [
        "Test 3D environments, animations, and physics",
        "Validate cross-platform builds (PC, console, mobile)",
        "Test digital twins and interactive simulations",
        "Check asset loading, textures, and rendering",
        "Report visual glitches and gameplay issues"
      ],
      skills: ["Unity / Unreal Engine familiarity", "Cross-platform testing", "3D rendering concepts", "Performance profiling", "Attention to visual detail"],
      seniority: "Entry-level to Senior",
      experience: "0-5 years"
    },
    {
      title: "QA Lead / Test Lead",
      icon: Users,
      description: "QA Leads bridge the gap between testing and management. They define test strategies, coordinate the QA team, and ensure quality gates are met before releases.",
      responsibilities: [
        "Define test strategy and test plans",
        "Assign tasks and mentor team members",
        "Review test coverage and quality metrics",
        "Coordinate with product and development teams",
        "Drive process improvements and best practices"
      ],
      skills: ["Leadership and mentoring", "Test management tools (TestRail, Zephyr)", "Risk assessment", "Agile/Scrum methodology", "Stakeholder communication"],
      seniority: "Senior",
      experience: "5-8 years"
    },
    {
      title: "SDET (Software Development Engineer in Test)",
      icon: Brain,
      description: "SDETs are developers who specialize in testability. They build test infrastructure, write production-level test code, and often contribute to the application codebase to improve quality.",
      responsibilities: [
        "Build and maintain test frameworks and tooling",
        "Write production-quality test automation code",
        "Contribute to application code for testability",
        "Design test architecture and patterns",
        "Implement custom testing solutions"
      ],
      skills: ["Strong programming (Java, Python, TypeScript)", "Software architecture patterns", "Test framework design", "DevOps and infrastructure", "Code review and clean code"],
      seniority: "Senior",
      experience: "4-7 years"
    },
    {
      title: "QA Manager / QA Director",
      icon: Shield,
      description: "QA Managers and Directors own the quality vision for the entire organization. They build teams, define processes, manage budgets, and ensure quality is embedded in the company culture.",
      responsibilities: [
        "Build and scale the QA team",
        "Define quality strategy across products",
        "Manage budgets, tools, and resources",
        "Report quality metrics to stakeholders",
        "Drive organizational quality culture"
      ],
      skills: ["People management and hiring", "Strategic planning", "Budget management", "Executive communication", "Industry trends and innovation"],
      seniority: "Director / VP level",
      experience: "8+ years"
    }
  ];

  return (
    <>
      <Helmet>
        <title>{postTitle}</title>
        <meta name="description" content={postDescription} />
        <link rel="canonical" href={`https://portfoliosemir.com/blog/${postSlug}`} />
        <meta property="og:title" content={postTitle} />
        <meta property="og:description" content={postDescription} />
        <meta property="og:url" content={`https://portfoliosemir.com/blog/${postSlug}`} />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content={postTitle} />
        <meta name="twitter:description" content={postDescription} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": postTitle,
            "description": postDescription,
            "url": `https://portfoliosemir.com/blog/${postSlug}`,
            "datePublished": postDateISO,
            "dateModified": postDateISO,
            "author": { "@type": "Person", "name": "Semir Kahvedžić", "url": "https://portfoliosemir.com" },
            "publisher": { "@type": "Person", "name": "Semir Kahvedžić" }
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://portfoliosemir.com/" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://portfoliosemir.com/blog" },
              { "@type": "ListItem", "position": 3, "name": postTitle }
            ]
          })}
        </script>
      </Helmet>

      <main className="min-h-screen bg-background">
        <Navigation />

        {/* Hero */}
        <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-gradient-hero relative overflow-hidden">
          <div className="absolute inset-0 bg-pattern opacity-50" />
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <ScrollReveal>
              <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>

              <div className="flex flex-wrap gap-2 mb-4">
                {["QA Roles", "Career Guide", "Testing Careers"].map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                ))}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">
                All QA Positions Explained: <span className="gradient-text">A Complete Guide</span>
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><User className="w-4 h-4" /><Link to="/#about" className="hover:text-primary transition-colors">Semir Kahvedžić</Link></span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{postDate}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />12 min read</span>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Article */}
        <article className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-4xl mx-auto prose-custom">

              {/* Intro */}
              <ScrollReveal>
                <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8 mb-12">
                  <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                    Quality Assurance isn't just one job - it's an entire ecosystem of specialized roles. Whether you're starting your career or looking to pivot within QA, understanding the landscape of positions helps you find your perfect fit.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    In this guide, I'll break down <strong className="text-foreground">every major QA position</strong>, what each role does, the skills you need, and where it fits on the seniority ladder. Let's explore the full spectrum of QA careers.
                  </p>
                </div>
              </ScrollReveal>

              {/* Experience Overview */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    📊 Experience Requirements at a Glance
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      Every QA role has a different entry point. Some positions you can land straight out of a bootcamp or university, while others require years of hands-on testing experience. Here's a general breakdown - keep in mind these ranges vary by company, region, and industry.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {qaPositions.map((pos) => (
                        <div key={pos.title} className="flex items-center justify-between gap-2 p-3 rounded-xl bg-muted/50">
                          <div className="flex items-center gap-2">
                            <pos.icon className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium text-foreground">{pos.title}</span>
                          </div>
                          <Badge variant="secondary" className="text-xs whitespace-nowrap">{pos.experience}</Badge>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground mt-4">
                      These are typical ranges. Strong portfolios, certifications, or open-source contributions can help you break into roles earlier. Conversely, some specialized roles like Security QA may require domain-specific experience beyond general QA years.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Positions */}
              {qaPositions.map((position, index) => (
                <ScrollReveal key={position.title} delay={index * 50}>
                  <div className="mb-10">
                    <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <position.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h2 className="text-xl md:text-2xl font-heading font-bold text-foreground">
                            {index + 1}. {position.title}
                          </h2>
                          <Badge variant="outline" className="mt-1 text-xs">{position.seniority}</Badge>
                          <Badge variant="secondary" className="mt-1 ml-1 text-xs">⏱ {position.experience}</Badge>
                        </div>
                      </div>

                      <p className="text-muted-foreground mb-6 leading-relaxed">
                        {position.description}
                      </p>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h3 className="text-sm font-heading font-bold text-foreground mb-3 uppercase tracking-wider">Key Responsibilities</h3>
                          <ul className="space-y-2">
                            {position.responsibilities.map((r, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <span className="text-primary mt-1">✓</span>
                                {r}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h3 className="text-sm font-heading font-bold text-foreground mb-3 uppercase tracking-wider">Required Skills</h3>
                          <div className="flex flex-wrap gap-2">
                            {position.skills.map((s, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">{s}</Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}

              {/* How to choose */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🧭 How to Choose the Right QA Role
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <div className="space-y-4">
                      {[
                        { q: "Love exploring apps and finding bugs?", a: "Start as a Manual QA Tester" },
                        { q: "Enjoy writing code and building systems?", a: "Go for Automation Engineer or SDET" },
                        { q: "Fascinated by speed and scalability?", a: "Performance QA is your path" },
                        { q: "Think like a hacker?", a: "Security QA / Pentesting" },
                        { q: "Passionate about mobile experiences?", a: "Mobile QA Engineer" },
                        { q: "Want to lead and mentor others?", a: "QA Lead or QA Manager" },
                        { q: "Love gaming and interactive experiences?", a: "Game QA Tester" }
                      ].map((item, i) => (
                        <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                          <span className="text-muted-foreground font-medium">{item.q}</span>
                          <span className="text-primary font-bold">→ {item.a}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal>
                <div className="bg-primary/5 border-2 border-primary/20 rounded-2xl p-6 md:p-8 text-center">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    Exploring QA Careers? Let's Connect
                  </h2>
                  <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                    Whether you're just starting in QA or looking to specialize, I'm happy to share insights from my own journey across manual testing, automation, and 3D/game testing.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <Button asChild>
                      <Link to="/#about">About Me</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link to="/blog/qa-engineer-career-path-salary-guide-2026">QA Career & Salary Guide →</Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </article>

        <RelatedPosts currentSlug={postSlug} />
        <Footer />
      </main>
    </>
  );
};

export default QaPositionsGuide;
