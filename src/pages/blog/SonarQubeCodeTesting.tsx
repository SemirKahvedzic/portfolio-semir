import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";

const SonarQubeCodeTesting = () => {
  return (
    <>
      <Helmet>
        <title>SonarQube Code Quality Testing Guide for QA Teams | Semir Kahvedžić</title>
        <meta name="description" content="Learn how to use SonarQube for static code analysis, code quality gates, and continuous inspection. Practical guide for QA engineers and development teams." />
        <link rel="canonical" href="https://portfoliosemir.com/blog/sonarqube-code-quality-testing-guide" />
        <meta property="og:title" content="SonarQube Code Quality Testing Guide for QA Teams" />
        <meta property="og:description" content="Learn how to use SonarQube for static code analysis and code quality gates." />
        <meta property="og:url" content="https://portfoliosemir.com/blog/sonarqube-code-quality-testing-guide" />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content="SonarQube Code Quality Testing Guide for QA Teams" />
        <meta name="twitter:description" content="Learn how to use SonarQube for static code analysis and code quality gates." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "SonarQube Code Quality Testing Guide for QA Teams",
            "description": "Learn how to use SonarQube for static code analysis and code quality gates.",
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
            "datePublished": "2026-02-10",
            "dateModified": "2026-02-10",
            "url": "https://portfoliosemir.com/blog/sonarqube-code-quality-testing-guide",
            "image": "https://portfoliosemir.com/og-image.png",
            "keywords": ["SonarQube", "code quality", "static analysis", "code testing", "QA Engineer"],
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://portfoliosemir.com/blog/sonarqube-code-quality-testing-guide"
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
              { "@type": "ListItem", "position": 3, "name": "SonarQube Code Quality Testing Guide" }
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
                <Badge variant="secondary">SonarQube</Badge>
                <Badge variant="secondary">Code Quality</Badge>
                <Badge variant="secondary">Static Analysis</Badge>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-foreground">
                SonarQube Code Quality Testing Guide for QA Teams
              </h1>
              
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm sm:text-base text-muted-foreground">
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <User className="w-4 h-4" />
                  <Link to="/qa-engineer-sarajevo" className="hidden xs:inline hover:text-primary transition-colors">Semir Kahvedžić</Link>
                  <Link to="/qa-engineer-sarajevo" className="xs:hidden hover:text-primary transition-colors">S. Kahvedžić</Link>
                </span>
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <Calendar className="w-4 h-4" />
                  <span className="hidden sm:inline">February 10, 2026</span>
                  <span className="sm:hidden">Feb 10, 2026</span>
                </span>
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <Clock className="w-4 h-4" />
                  11 min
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
                  Code quality directly impacts software reliability. As a <Link to="/qa-engineer-sarajevo" className="text-primary hover:underline">QA Engineer</Link>, 
                  I use SonarQube to catch bugs, vulnerabilities, and code smells before they reach production. 
                  Here's how to leverage SonarQube for continuous code quality inspection.
                </p>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">1. What is SonarQube?</h2>
                <p className="text-muted-foreground mb-4">
                  SonarQube is an open-source platform for continuous inspection of code quality. It performs automatic 
                  static analysis to detect bugs, vulnerabilities, and code smells across 30+ programming languages.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li>Detects bugs and security vulnerabilities automatically</li>
                  <li>Measures code coverage and duplication</li>
                  <li>Enforces quality gates to prevent bad code from shipping</li>
                  <li>Tracks technical debt over time</li>
                </ul>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">2. Setting Up SonarQube</h2>
                <p className="text-muted-foreground mb-4">
                  You can run SonarQube locally with Docker or use SonarCloud for hosted analysis:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <pre className="text-sm text-muted-foreground overflow-x-auto"><code>{`# Run SonarQube with Docker
docker run -d --name sonarqube \\
  -p 9000:9000 \\
  sonarqube:community

# Install SonarScanner
npm install -g sonarqube-scanner

# Create sonar-project.properties
sonar.projectKey=my-project
sonar.sources=src
sonar.host.url=http://localhost:9000
sonar.token=your-generated-token`}</code></pre>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">3. Understanding Quality Gates</h2>
                <p className="text-muted-foreground mb-4">
                  Quality gates are the most powerful feature of SonarQube. They define conditions that code must meet 
                  before it can be merged or deployed:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <ul className="space-y-3 text-muted-foreground">
                    <li><strong>Coverage:</strong> Minimum 80% code coverage on new code</li>
                    <li><strong>Duplications:</strong> Less than 3% duplicated lines</li>
                    <li><strong>Bugs:</strong> Zero new bugs allowed</li>
                    <li><strong>Vulnerabilities:</strong> Zero new security vulnerabilities</li>
                    <li><strong>Code Smells:</strong> Technical debt ratio below threshold</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">4. Key Metrics for QA Engineers</h2>
                <p className="text-muted-foreground mb-4">
                  As QA engineers, these SonarQube metrics are most relevant to our work:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Reliability Rating:</strong> A-E scale based on bug severity</li>
                  <li><strong>Security Rating:</strong> A-E scale based on vulnerability severity</li>
                  <li><strong>Maintainability Rating:</strong> Based on technical debt ratio</li>
                  <li><strong>Coverage:</strong> Percentage of code covered by tests</li>
                  <li><strong>Complexity:</strong> Cyclomatic and cognitive complexity scores</li>
                </ul>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">5. Common Issues SonarQube Catches</h2>
                <p className="text-muted-foreground mb-4">
                  Here are real-world issues I frequently see SonarQube flag:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Null pointer dereferences:</strong> Accessing properties without null checks</li>
                  <li><strong>SQL injection risks:</strong> Concatenated SQL queries instead of parameterized</li>
                  <li><strong>Hardcoded credentials:</strong> API keys or passwords in source code</li>
                  <li><strong>Unused imports/variables:</strong> Dead code that adds confusion</li>
                  <li><strong>Cognitive complexity:</strong> Functions too complex to maintain</li>
                </ul>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">6. CI/CD Integration</h2>
                <p className="text-muted-foreground mb-4">
                  Integrating SonarQube into your CI/CD pipeline ensures every commit is analyzed:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <pre className="text-sm text-muted-foreground overflow-x-auto"><code>{`# GitHub Actions example
name: SonarQube Analysis
on: [push, pull_request]

jobs:
  sonarqube:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: SonarQube Scan
        uses: sonarsource/sonarqube-scan-action@v3
        env:
          SONAR_TOKEN: \${{ secrets.SONAR_TOKEN }}
          SONAR_HOST_URL: \${{ secrets.SONAR_HOST_URL }}
      - name: Quality Gate Check
        uses: sonarsource/sonarqube-quality-gate-action@v1
        env:
          SONAR_TOKEN: \${{ secrets.SONAR_TOKEN }}`}</code></pre>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">7. SonarQube vs Other Tools</h2>
                <p className="text-muted-foreground mb-4">
                  SonarQube complements other testing tools in the QA pipeline:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <ul className="space-y-3 text-muted-foreground">
                    <li><strong>SonarQube:</strong> Static code analysis - finds bugs before runtime</li>
                    <li><strong>Playwright:</strong> E2E testing - validates user flows (<Link to="/blog/playwright-automation-testing-example" className="text-primary hover:underline">see my guide</Link>)</li>
                    <li><strong>OWASP ZAP:</strong> Dynamic security testing - finds runtime vulnerabilities (<Link to="/blog/zap-pentesting-guide-qa-engineers" className="text-primary hover:underline">see my guide</Link>)</li>
                    <li><strong>Manual Testing:</strong> Exploratory testing - catches UX issues (<Link to="/blog/manual-testing-checklist-web-apps" className="text-primary hover:underline">see my checklist</Link>)</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">Conclusion</h2>
                <p className="text-muted-foreground mb-8">
                  SonarQube is an essential tool for maintaining code quality at scale. By integrating it into your 
                  development workflow, you catch issues early and reduce the cost of fixing defects. Combined with 
                  <Link to="/blog/how-i-test-web-apps-qa-engineer-sarajevo" className="text-primary hover:underline"> comprehensive QA testing</Link>, 
                  it creates a robust quality assurance pipeline.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="bg-muted/30 border-2 border-foreground/10 rounded-2xl p-6 md:p-8 mt-12">
                  <h3 className="text-xl font-heading font-bold mb-4 text-foreground">Need Code Quality Consulting?</h3>
                  <p className="text-muted-foreground mb-6">
                    I help teams set up SonarQube, define quality gates, and integrate static analysis 
                    into their CI/CD pipelines for continuous code quality improvement.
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

        <RelatedPosts currentSlug="sonarqube-code-quality-testing-guide" />

        <Footer />
      </main>
    </>
  );
};

export default SonarQubeCodeTesting;
