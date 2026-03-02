import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";

const PerformanceTestingGuide = () => {
  return (
    <>
      <Helmet>
        <title>Performance Testing Guide: Tools, Workflow & Best Practices | Semir Kahvedžić</title>
        <meta name="description" content="Complete guide to performance testing - learn load testing, stress testing, and benchmarking with tools like k6, JMeter, and Lighthouse. Practical workflow for QA engineers." />
        <link rel="canonical" href="https://portfoliosemir.com/blog/performance-testing-guide-tools-workflow" />
        <meta property="og:title" content="Performance Testing Guide: Tools, Workflow & Best Practices" />
        <meta property="og:description" content="Complete guide to performance testing with k6, JMeter, Lighthouse, and practical QA workflows." />
        <meta property="og:url" content="https://portfoliosemir.com/blog/performance-testing-guide-tools-workflow" />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content="Performance Testing Guide: Tools, Workflow & Best Practices" />
        <meta name="twitter:description" content="Complete guide to performance testing with k6, JMeter, Lighthouse, and practical QA workflows." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "Performance Testing Guide: Tools, Workflow & Best Practices",
            "description": "Complete guide to performance testing with k6, JMeter, Lighthouse, and practical QA workflows.",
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
            "datePublished": "2026-02-18",
            "dateModified": "2026-02-18",
            "url": "https://portfoliosemir.com/blog/performance-testing-guide-tools-workflow",
            "image": "https://portfoliosemir.com/og-image.png",
            "keywords": ["performance testing", "load testing", "k6", "JMeter", "Lighthouse", "stress testing"],
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://portfoliosemir.com/blog/performance-testing-guide-tools-workflow"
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
              { "@type": "ListItem", "position": 3, "name": "Performance Testing Guide" }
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
                <Badge variant="secondary">Performance Testing</Badge>
                <Badge variant="secondary">Load Testing</Badge>
                <Badge variant="secondary">QA Tools</Badge>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-foreground">
                Performance Testing Guide: Tools, Workflow & Best Practices
              </h1>
              
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm sm:text-base text-muted-foreground">
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <User className="w-4 h-4" />
                  <Link to="/qa-engineer-sarajevo" className="hidden xs:inline hover:text-primary transition-colors">Semir Kahvedžić</Link>
                  <Link to="/qa-engineer-sarajevo" className="xs:hidden hover:text-primary transition-colors">S. Kahvedžić</Link>
                </span>
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <Calendar className="w-4 h-4" />
                  <span className="hidden sm:inline">February 18, 2026</span>
                  <span className="sm:hidden">Feb 18, 2026</span>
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
            <div className="max-w-3xl mx-auto prose prose-lg dark:prose-invert">
              <ScrollReveal>
                <p className="lead text-xl text-muted-foreground mb-8">
                  A fast website isn't a luxury - it's a requirement. Slow applications lose users, revenue, and search rankings. 
                  As a <Link to="/qa-engineer-sarajevo" className="text-primary hover:underline">QA Engineer</Link>, performance 
                  testing is a critical part of my workflow. Here's the complete guide to testing performance - from strategy 
                  to tools to execution.
                </p>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">1. What is Performance Testing?</h2>
                <p className="text-muted-foreground mb-4">
                  Performance testing measures how a system behaves under various conditions - speed, stability, scalability, 
                  and resource usage. It answers the question: "Can this application handle real-world traffic without breaking?"
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <ul className="space-y-3 text-muted-foreground">
                    <li><strong>Load Testing:</strong> Simulates expected user traffic to verify the system handles normal load</li>
                    <li><strong>Stress Testing:</strong> Pushes beyond normal capacity to find the breaking point</li>
                    <li><strong>Spike Testing:</strong> Tests sudden traffic surges (e.g., flash sales, viral content)</li>
                    <li><strong>Soak Testing:</strong> Runs sustained load over hours to detect memory leaks and degradation</li>
                    <li><strong>Scalability Testing:</strong> Measures how well the system scales with increasing users or data</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">2. Why Performance Testing Matters</h2>
                <p className="text-muted-foreground mb-4">
                  Skipping performance testing is one of the most expensive mistakes teams make:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>User experience:</strong> 53% of mobile users abandon sites that take over 3 seconds to load</li>
                  <li><strong>Revenue impact:</strong> Amazon found that every 100ms of latency costs 1% in sales</li>
                  <li><strong>SEO rankings:</strong> Google uses Core Web Vitals as ranking signals - slow sites rank lower</li>
                  <li><strong>System reliability:</strong> Untested systems crash under unexpected load spikes</li>
                  <li><strong>Cost savings:</strong> Catching bottlenecks early is 10x cheaper than fixing them in production</li>
                </ul>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">3. Performance Testing Tools</h2>
                <p className="text-muted-foreground mb-4">
                  Here are the essential tools I use for different types of performance testing:
                </p>

                <h3 className="text-xl font-heading font-bold mt-8 mb-3 text-foreground">k6 - Modern Load Testing</h3>
                <p className="text-muted-foreground mb-4">
                  k6 is my go-to for API and backend load testing. It uses JavaScript for writing tests, 
                  making it developer-friendly and easy to integrate into CI/CD:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <pre className="text-sm text-muted-foreground overflow-x-auto"><code>{`// k6 load test example
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 20 },   // Ramp up to 20 users
    { duration: '1m', target: 20 },    // Stay at 20 users
    { duration: '30s', target: 50 },   // Ramp up to 50 users
    { duration: '1m', target: 50 },    // Stay at 50 users
    { duration: '30s', target: 0 },    // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],  // 95% under 500ms
    http_req_failed: ['rate<0.01'],    // Less than 1% errors
  },
};

export default function () {
  const res = http.get('https://api.example.com/products');
  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });
  sleep(1);
}`}</code></pre>
                </div>

                <h3 className="text-xl font-heading font-bold mt-8 mb-3 text-foreground">Apache JMeter - Enterprise Load Testing</h3>
                <p className="text-muted-foreground mb-4">
                  JMeter is the industry standard for complex load testing scenarios with its GUI-based test builder:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li>Supports HTTP, HTTPS, SOAP, REST, FTP, JDBC, and more</li>
                  <li>GUI for building test plans without code</li>
                  <li>Distributed testing across multiple machines</li>
                  <li>Rich reporting with graphs and dashboards</li>
                  <li>Extensive plugin ecosystem</li>
                </ul>

                <h3 className="text-xl font-heading font-bold mt-8 mb-3 text-foreground">Lighthouse - Frontend Performance</h3>
                <p className="text-muted-foreground mb-4">
                  Built into Chrome DevTools, Lighthouse audits page performance and provides actionable recommendations:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <pre className="text-sm text-muted-foreground overflow-x-auto"><code>{`# Run Lighthouse from CLI
npx lighthouse https://yoursite.com \\
  --output=json \\
  --output-path=./report.json \\
  --chrome-flags="--headless"

# Lighthouse CI for automated checks
npm install -g @lhci/cli
lhci autorun --config=lighthouserc.json`}</code></pre>
                </div>

                <h3 className="text-xl font-heading font-bold mt-8 mb-3 text-foreground">Other Notable Tools</h3>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <ul className="space-y-3 text-muted-foreground">
                    <li><strong>Gatling:</strong> Scala-based load testing with excellent reporting</li>
                    <li><strong>Artillery:</strong> Node.js-based, great for quick load tests</li>
                    <li><strong>WebPageTest:</strong> Detailed waterfall analysis for frontend performance</li>
                    <li><strong>PageSpeed Insights:</strong> Google's tool combining lab and field data</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">4. The Performance Testing Workflow</h2>
                <p className="text-muted-foreground mb-4">
                  Here's the step-by-step workflow I follow for every performance testing engagement:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <ol className="list-decimal pl-6 space-y-3 text-muted-foreground">
                    <li><strong>Define objectives:</strong> What are the target response times, throughput, and error rates?</li>
                    <li><strong>Identify critical paths:</strong> Focus on user journeys that matter most (login, checkout, search)</li>
                    <li><strong>Set up test environment:</strong> Mirror production as closely as possible</li>
                    <li><strong>Create test scripts:</strong> Write realistic scenarios with think times and varied data</li>
                    <li><strong>Execute baseline test:</strong> Run with low load to establish performance benchmarks</li>
                    <li><strong>Ramp up gradually:</strong> Increase load in stages to identify bottlenecks</li>
                    <li><strong>Monitor everything:</strong> Track CPU, memory, disk I/O, network, and database queries</li>
                    <li><strong>Analyze results:</strong> Look at p50, p95, p99 response times, not just averages</li>
                    <li><strong>Report findings:</strong> Document bottlenecks with data and recommended fixes</li>
                    <li><strong>Retest after fixes:</strong> Verify improvements and catch regressions</li>
                  </ol>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">5. Key Metrics to Track</h2>
                <p className="text-muted-foreground mb-4">
                  Don't just look at averages - percentiles tell the real story:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Response Time (p95/p99):</strong> 95th and 99th percentile response times reveal worst-case scenarios</li>
                  <li><strong>Throughput:</strong> Requests per second the system can handle</li>
                  <li><strong>Error Rate:</strong> Percentage of failed requests under load</li>
                  <li><strong>Concurrent Users:</strong> Maximum simultaneous users before degradation</li>
                  <li><strong>CPU/Memory Usage:</strong> Server resource consumption under load</li>
                  <li><strong>Database Query Time:</strong> Slow queries are the most common bottleneck</li>
                  <li><strong>Time to First Byte (TTFB):</strong> Server response time before content starts loading</li>
                </ul>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">6. Common Bottlenecks & Fixes</h2>
                <p className="text-muted-foreground mb-4">
                  After years of performance testing, these are the most common issues I encounter:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <ul className="space-y-3 text-muted-foreground">
                    <li><strong>Unoptimized database queries:</strong> Add indexes, use pagination, avoid N+1 queries</li>
                    <li><strong>Missing caching:</strong> Implement Redis/Memcached for frequently accessed data</li>
                    <li><strong>Large uncompressed assets:</strong> Use WebP images, gzip/brotli compression, CDN delivery</li>
                    <li><strong>Synchronous processing:</strong> Move heavy tasks to background queues (email, reports)</li>
                    <li><strong>Memory leaks:</strong> Profile with heap snapshots, fix event listener cleanup</li>
                    <li><strong>Connection pool exhaustion:</strong> Configure proper pool sizes for database connections</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">7. CI/CD Integration</h2>
                <p className="text-muted-foreground mb-4">
                  Automate performance testing in your pipeline to catch regressions early:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <pre className="text-sm text-muted-foreground overflow-x-auto"><code>{`# GitHub Actions - k6 performance test
name: Performance Tests
on: [push]

jobs:
  load-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Run k6 load test
        uses: grafana/k6-action@v0.3.1
        with:
          filename: tests/load-test.js
          flags: --out json=results.json
      - name: Check thresholds
        run: |
          if grep -q '"fail"' results.json; then
            echo "Performance thresholds exceeded!"
            exit 1
          fi`}</code></pre>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">8. Performance Testing in the QA Pipeline</h2>
                <p className="text-muted-foreground mb-4">
                  Performance testing works best alongside other QA practices:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <ul className="space-y-3 text-muted-foreground">
                    <li><strong>Functional testing:</strong> Verify features work before testing performance (<Link to="/blog/manual-testing-checklist-web-apps" className="text-primary hover:underline">see my checklist</Link>)</li>
                    <li><strong>E2E testing:</strong> Automate user flows, then measure their performance (<Link to="/blog/playwright-automation-testing-example" className="text-primary hover:underline">Playwright guide</Link>)</li>
                    <li><strong>Security testing:</strong> Performance and security go hand in hand (<Link to="/blog/zap-pentesting-guide-qa-engineers" className="text-primary hover:underline">ZAP guide</Link>)</li>
                    <li><strong>Code quality:</strong> Clean code performs better (<Link to="/blog/sonarqube-code-quality-testing-guide" className="text-primary hover:underline">SonarQube guide</Link>)</li>
                    <li><strong>SEO audits:</strong> Page speed directly impacts search rankings (<Link to="/blog/why-seo-matters-for-your-website" className="text-primary hover:underline">SEO guide</Link>)</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">Conclusion</h2>
                <p className="text-muted-foreground mb-8">
                  Performance testing isn't something you do once - it's an ongoing practice. By integrating load tests into 
                  your CI/CD pipeline, monitoring key metrics, and addressing bottlenecks early, you build applications that 
                  stay fast and reliable at scale. Combined with{" "}
                  <Link to="/blog/how-i-test-web-apps-qa-engineer-sarajevo" className="text-primary hover:underline">
                    comprehensive QA testing
                  </Link>, performance testing ensures your users get the experience they deserve.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="bg-muted/30 border-2 border-foreground/10 rounded-2xl p-6 md:p-8 mt-12">
                  <h3 className="text-xl font-heading font-bold mb-4 text-foreground">Need Performance Testing Help?</h3>
                  <p className="text-muted-foreground mb-6">
                    I help teams set up performance testing workflows, identify bottlenecks, and optimize 
                    applications for speed and reliability under real-world traffic conditions.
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

        <RelatedPosts currentSlug="performance-testing-guide-tools-workflow" />

        <Footer />
      </main>
    </>
  );
};

export default PerformanceTestingGuide;