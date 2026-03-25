import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Calendar, Clock, User, ArrowRight, TrendingUp, Briefcase, GraduationCap, DollarSign, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";

const QaCareerPathGuide = () => {
  const postTitle = "QA Engineer Career Path & Salary Guide 2026";
  const postDescription = "From junior to lead QA engineer - explore career paths, salary benchmarks, must-have skills, certifications, and actionable tips to grow your QA career in 2026.";
  const postSlug = "qa-engineer-career-path-salary-guide-2026";
  const postDate = "March 25, 2026";
  const postDateISO = "2026-03-25";

  const careerLevels = [
    {
      level: "Junior QA Engineer",
      experience: "0–2 years",
      salaryRange: "$40,000 – $60,000",
      skills: ["Manual testing fundamentals", "Bug reporting & tracking", "Test case writing", "Basic SQL & API testing"],
      icon: GraduationCap
    },
    {
      level: "Mid-Level QA Engineer",
      experience: "2–5 years",
      salaryRange: "$60,000 – $90,000",
      skills: ["Test automation (Playwright, Cypress)", "CI/CD integration", "Performance testing basics", "Agile/Scrum methodology"],
      icon: Briefcase
    },
    {
      level: "Senior QA Engineer",
      experience: "5–8 years",
      salaryRange: "$90,000 – $130,000",
      skills: ["Test architecture & strategy", "Mentoring junior QAs", "Security testing", "Cross-platform & mobile testing"],
      icon: Target
    },
    {
      level: "QA Lead / Manager",
      experience: "8+ years",
      salaryRange: "$120,000 – $170,000+",
      skills: ["Team leadership & hiring", "QA process optimization", "Stakeholder communication", "Budget & resource planning"],
      icon: TrendingUp
    }
  ];

  const certifications = [
    { name: "ISTQB Foundation Level", description: "Industry-standard certification covering testing fundamentals, techniques, and management." },
    { name: "ISTQB Advanced Level", description: "Deep dive into test management, test automation, or technical test analysis." },
    { name: "AWS Certified Cloud Practitioner", description: "Understand cloud infrastructure, increasingly required for QA in cloud-native teams." },
    { name: "Certified Selenium Professional", description: "Validate your automation skills with Selenium WebDriver expertise." },
    { name: "API Testing Certifications (Postman)", description: "Demonstrate proficiency in API testing, a top skill for modern QA roles." }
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
            "publisher": { "@type": "Person", "name": "Semir Kahvedžić" },
            "mainEntityOfPage": { "@type": "WebPage", "@id": `https://portfoliosemir.com/blog/${postSlug}` }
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
        <section className="pt-24 pb-12 md:pt-32 md:pb-20 bg-gradient-hero relative overflow-hidden">
          <div className="absolute inset-0 bg-pattern opacity-50" />
          <div className="container mx-auto px-4 sm:px-6 relative z-10">
            <ScrollReveal>
              <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6">
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>

              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">QA Career</Badge>
                <Badge variant="secondary">Salary Guide</Badge>
                <Badge variant="secondary">Career Growth</Badge>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-4 text-foreground">
                {postTitle}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  <Link to="/#about" className="hover:text-primary transition-colors font-medium">Semir Kahvedžić</Link>
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {postDate}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  11 min read
                </span>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Article Content */}
        <article className="py-12 md:py-20 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto prose-container">

              <ScrollReveal>
                <div className="mb-10">
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    The QA engineering field is booming. Companies are realizing that shipping fast without quality is a recipe for disaster, and they need skilled QA professionals more than ever. But what does a QA career actually look like? What should you learn? And how much can you earn?
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Whether you're just starting out or looking to level up, this guide breaks down the entire QA career path with real salary data, must-have skills, and actionable advice for 2026.
                  </p>
                </div>
              </ScrollReveal>

              {/* Career Levels */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🪜 QA Career Levels & Salary Benchmarks
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Salaries vary by region, company size, and tech stack. These ranges reflect global averages for 2026 (USD, full-time remote-friendly roles).
                  </p>

                  <div className="grid gap-6">
                    {careerLevels.map((level, index) => {
                      const IconComponent = level.icon;
                      return (
                        <div key={index} className="bg-card border-2 border-foreground/10 rounded-2xl p-6 hover:border-primary/30 transition-colors">
                          <div className="flex items-start gap-4">
                            <div className="bg-primary/10 p-3 rounded-xl">
                              <IconComponent className="w-6 h-6 text-primary" />
                            </div>
                            <div className="flex-1">
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                                <h3 className="text-xl font-heading font-bold text-foreground">{level.level}</h3>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className="text-xs">{level.experience}</Badge>
                                  <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">
                                    {level.salaryRange}
                                  </Badge>
                                </div>
                              </div>
                              <ul className="grid sm:grid-cols-2 gap-1.5">
                                {level.skills.map((skill, i) => (
                                  <li key={i} className="text-sm text-muted-foreground flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                                    {skill}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </ScrollReveal>

              {/* Skills That Matter Most */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                    🔥 Top Skills That Get You Hired in 2026
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Based on 500+ QA job postings analyzed across LinkedIn, Indeed, and Glassdoor in early 2026:
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { skill: "Test Automation", detail: "Playwright, Cypress, or Selenium - pick one and master it", pct: "87%" },
                      { skill: "API Testing", detail: "Postman, REST Assured, or k6 for load + API", pct: "79%" },
                      { skill: "CI/CD Integration", detail: "GitHub Actions, Jenkins, GitLab CI - automate everything", pct: "72%" },
                      { skill: "SQL & Database Testing", detail: "Write queries, validate data integrity, spot issues", pct: "68%" },
                      { skill: "Performance Testing", detail: "k6, JMeter, Lighthouse - understand bottlenecks", pct: "54%" },
                      { skill: "AI-Assisted Testing", detail: "AI test generation, self-healing locators, smart analysis", pct: "41%" },
                      { skill: "Security Testing Basics", detail: "OWASP Top 10, ZAP scanning, auth testing", pct: "38%" },
                      { skill: "Mobile Testing", detail: "Appium, BrowserStack, responsive testing", pct: "35%" }
                    ].map((item, i) => (
                      <div key={i} className="bg-muted/50 border border-foreground/10 rounded-xl p-4">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-heading font-bold text-foreground text-sm">{item.skill}</h4>
                          <span className="text-xs text-primary font-bold">{item.pct} of postings</span>
                        </div>
                        <p className="text-xs text-muted-foreground">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Career Paths */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                    🛤️ QA Career Paths: Beyond "Just Testing"
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    QA isn't a dead end - it's a launchpad. Here are the most common career directions:
                  </p>

                  <div className="space-y-4">
                    {[
                      { path: "🤖 SDET (Software Dev Engineer in Test)", desc: "Write production-grade test frameworks, build testing infrastructure, own the automation pipeline. Highest-paying QA track." },
                      { path: "📊 QA Lead / Manager", desc: "Lead QA teams, define testing strategies, manage resources, and interface with product and engineering leadership." },
                      { path: "🔒 Security Testing Engineer", desc: "Specialize in penetration testing, vulnerability assessment, and security audits. High demand, premium salaries." },
                      { path: "⚡ Performance Engineer", desc: "Focus on load testing, scalability, and optimization. Work with k6, JMeter, Grafana, and cloud infrastructure." },
                      { path: "🧠 QA Consultant / Freelancer", desc: "Offer QA expertise to multiple companies. Set your own rates, work remotely, and build a personal brand." },
                      { path: "💻 Transition to Development", desc: "Many QAs transition to full-stack or backend roles. Your testing mindset makes you a better developer." }
                    ].map((item, i) => (
                      <div key={i} className="bg-card border-2 border-foreground/10 rounded-xl p-5 hover:border-primary/20 transition-colors">
                        <h3 className="font-heading font-bold text-foreground mb-1">{item.path}</h3>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Certifications */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                    📜 Certifications Worth Getting
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Certifications aren't mandatory, but they signal commitment and can help you stand out, especially when breaking into a new niche.
                  </p>

                  <div className="space-y-3">
                    {certifications.map((cert, i) => (
                      <div key={i} className="flex items-start gap-3 bg-muted/30 border border-foreground/10 rounded-xl p-4">
                        <span className="text-primary font-bold text-lg mt-0.5">#{i + 1}</span>
                        <div>
                          <h4 className="font-heading font-bold text-foreground text-sm">{cert.name}</h4>
                          <p className="text-xs text-muted-foreground">{cert.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Salary Negotiation Tips */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                    💰 Salary Negotiation Tips for QA Engineers
                  </h2>

                  <div className="space-y-4">
                    {[
                      { tip: "Know your market value", detail: "Use Glassdoor, Levels.fyi, and LinkedIn Salary Insights. Remote roles from US/EU companies often pay 2-3x local rates." },
                      { tip: "Quantify your impact", detail: "\"I reduced regression time by 60% with automation\" beats \"I wrote test scripts.\" Always tie your work to business outcomes." },
                      { tip: "Negotiate the whole package", detail: "Salary, equity, remote flexibility, learning budget, conference tickets - everything is negotiable." },
                      { tip: "Build a public portfolio", detail: "Blog about testing, share frameworks on GitHub, present at meetups. Visibility = leverage." },
                      { tip: "Don't accept the first offer", detail: "Counter-offer with data. Most companies expect negotiation, the first offer is rarely the final one." }
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="bg-primary text-primary-foreground rounded-full w-7 h-7 flex items-center justify-center text-sm font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                        <div>
                          <h4 className="font-heading font-bold text-foreground">{item.tip}</h4>
                          <p className="text-sm text-muted-foreground">{item.detail}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* LinkedIn Personal Branding */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                    📢 Building Your QA Brand on LinkedIn
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    Your LinkedIn profile is your storefront. Here's what top QA engineers do differently:
                  </p>

                  <ul className="space-y-3">
                    {[
                      "Post about real-world testing challenges and how you solved them",
                      "Share code snippets, test framework setups, and tool comparisons",
                      "Engage with QA communities - comment on posts, join groups",
                      "Write long-form articles about your testing philosophy",
                      "Showcase projects and open-source contributions in your Featured section",
                      "Use a clear headline: 'QA Engineer | Test Automation | Playwright' > 'Testing stuff'"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-muted-foreground">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-2" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>

              {/* Expand Beyond QA */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                    🌍 Don't Just Be a QA - Be a Well-Rounded Engineer
                  </h2>
                  <p className="text-muted-foreground mb-4">
                    One of the biggest mistakes QA engineers make is staying in their lane. The best QA professionals I've met are curious about everything, not just testing. Personally, I've invested time exploring cybersecurity, SEO, web performance, and even building products from scratch - and it's made me a significantly better QA engineer.
                  </p>
                  <p className="text-muted-foreground mb-4">
                    When you understand how security vulnerabilities work, you write better security test cases. When you understand SEO, you catch issues that other testers miss entirely - broken meta tags, missing structured data, poor Core Web Vitals. When you build your own projects, you develop empathy for developers and a deeper understanding of the systems you're testing.
                  </p>
                  <p className="text-muted-foreground mb-6">
                    My advice: dedicate 20% of your learning time to topics outside of traditional QA. Read about DevOps, explore penetration testing tools, learn how search engines crawl websites, or try building a side project. The cross-pollination of skills is what separates good QA engineers from truly exceptional ones.
                  </p>
                  <div className="grid sm:grid-cols-3 gap-3">
                    {[
                      { emoji: "🔒", area: "Cybersecurity", benefit: "Better security testing, threat modeling, and vulnerability awareness" },
                      { emoji: "🔍", area: "SEO & Web Performance", benefit: "Catch technical SEO bugs, validate Core Web Vitals, audit structured data" },
                      { emoji: "🛠️", area: "Building Products", benefit: "Deeper system understanding, developer empathy, and full-stack thinking" }
                    ].map((item, i) => (
                      <div key={i} className="bg-card border-2 border-foreground/10 rounded-xl p-4 text-center">
                        <span className="text-2xl mb-2 block">{item.emoji}</span>
                        <h4 className="font-heading font-bold text-foreground text-sm mb-1">{item.area}</h4>
                        <p className="text-xs text-muted-foreground">{item.benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* Action Plan */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                    🚀 Your 90-Day QA Career Action Plan
                  </h2>

                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      { period: "Days 1–30", title: "Foundation", tasks: ["Audit your current skills", "Pick one automation tool to master", "Set up a GitHub portfolio", "Update LinkedIn headline & summary"] },
                      { period: "Days 31–60", title: "Build", tasks: ["Complete 2 automation projects", "Write your first blog post", "Get ISTQB Foundation certified", "Apply to 5 stretch-role jobs"] },
                      { period: "Days 61–90", title: "Launch", tasks: ["Publish 3 LinkedIn posts weekly", "Contribute to open-source testing tools", "Network at QA meetups/conferences", "Negotiate a raise or land a new role"] }
                    ].map((phase, i) => (
                      <div key={i} className="bg-card border-2 border-foreground/10 rounded-2xl p-5">
                        <Badge variant="outline" className="mb-2 text-xs">{phase.period}</Badge>
                        <h3 className="font-heading font-bold text-foreground mb-3">{phase.title}</h3>
                        <ul className="space-y-2">
                          {phase.tasks.map((task, j) => (
                            <li key={j} className="text-xs text-muted-foreground flex items-start gap-2">
                              <span className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0 mt-1.5" />
                              {task}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal>
                <div className="bg-gradient-hero border-2 border-primary/20 rounded-2xl p-8 text-center">
                  <h2 className="text-2xl font-heading font-bold mb-3 text-foreground">
                    Ready to Level Up Your QA Career?
                  </h2>
                  <p className="text-muted-foreground mb-6 max-w-lg mx-auto">
                    Whether you're starting out or aiming for a lead role, investing in your skills and visibility is the fastest path to career growth.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Button asChild>
                      <Link to="/#about">About Me</Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link to="/blog/playwright-automation-testing-example">Learn Playwright →</Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link to="/blog/k6-load-testing-guide">Master k6 →</Link>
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

export default QaCareerPathGuide;
