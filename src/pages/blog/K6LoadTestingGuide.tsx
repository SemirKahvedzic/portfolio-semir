import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";

const K6LoadTestingGuide = () => {
  const postTitle = "k6 Load Testing Guide: Scripts, Thresholds & CI/CD";
  const postDescription = "Learn how to use k6 for load testing - write test scripts, set thresholds, analyze results, and integrate into CI/CD pipelines for reliable performance testing.";
  const postSlug = "k6-load-testing-guide";
  const postDate = "March 7, 2026";
  const postDateISO = "2026-03-07";

  return (
    <>
      <Helmet>
        <title>{postTitle} | Semir Kahvedzic</title>
        <meta name="description" content={postDescription} />
        <link rel="canonical" href={`https://portfoliosemir.com/blog/${postSlug}`} />
        <meta property="og:title" content={postTitle} />
        <meta property="og:description" content={postDescription} />
        <meta property="og:url" content={`https://portfoliosemir.com/blog/${postSlug}`} />
        <meta property="og:type" content="article" />
        <meta property="og:image" content="https://portfoliosemir.com/og-image.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={postTitle} />
        <meta name="twitter:description" content={postDescription} />
        <meta name="twitter:image" content="https://portfoliosemir.com/og-image.png" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": postTitle,
            "description": postDescription,
            "url": `https://portfoliosemir.com/blog/${postSlug}`,
            "datePublished": postDateISO,
            "dateModified": postDateISO,
            "author": {
              "@type": "Person",
              "name": "Semir Kahvedzic",
              "jobTitle": "QA Engineer",
              "url": "https://portfoliosemir.com"
            },
            "publisher": {
              "@type": "Person",
              "name": "Semir Kahvedzic"
            },
            "keywords": ["k6", "load testing", "performance testing", "CI/CD", "stress testing", "API testing"],
            "image": "https://portfoliosemir.com/og-image.png"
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
              <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>

              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">k6</Badge>
                <Badge variant="secondary">Load Testing</Badge>
                <Badge variant="secondary">Performance</Badge>
                <Badge variant="secondary">CI/CD</Badge>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">
                {postTitle}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <Link to="/qa-engineer-sarajevo" className="flex items-center gap-1 hover:text-primary transition-colors">
                  <User className="w-4 h-4" />
                  Semir Kahvedzic
                </Link>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {postDate}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  10 min read
                </span>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Article */}
        <article className="py-12 md:py-20">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto prose-custom">

              <ScrollReveal>
                <section className="mb-10">
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    Performance testing often gets pushed to the end of the pipeline - or skipped entirely. But when your API starts crawling under 500 concurrent users, you'll wish you'd tested earlier. <strong>k6</strong> by Grafana Labs is a modern, developer-friendly load testing tool that makes it easy to write performance tests in JavaScript and run them from your terminal or CI/CD pipeline.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    In this guide, I'll walk you through everything you need to start load testing with k6 - from writing your first script to setting thresholds, analyzing results, and integrating it into your deployment workflow.
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">1. Why k6?</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Unlike older tools like JMeter or Gatling, k6 was built for modern development workflows. Here's what makes it stand out:
                  </p>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">-</span>
                      <span><strong>JavaScript ES6 scripting</strong> - no XML configs, no GUI required</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">-</span>
                      <span><strong>CLI-first</strong> - runs from terminal, perfect for CI/CD</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">-</span>
                      <span><strong>Low resource usage</strong> - single binary, written in Go</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">-</span>
                      <span><strong>Built-in metrics</strong> - HTTP timings, error rates, throughput out of the box</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">-</span>
                      <span><strong>Thresholds & checks</strong> - pass/fail criteria built into the script</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">-</span>
                      <span><strong>Grafana integration</strong> - stream results to InfluxDB, Prometheus, or Grafana Cloud</span>
                    </li>
                  </ul>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">2. Installing k6</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    k6 is a standalone binary - no runtime dependencies needed:
                  </p>
                  <div className="bg-card border-2 border-foreground/10 rounded-xl p-4 sm:p-6 mb-4 overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
{`# macOS
brew install k6

# Windows
choco install k6

# Linux (Debian/Ubuntu)
sudo gpg -k
sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg \\
  --keyserver hkp://keyserver.ubuntu.com:80 --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D68
echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] https://dl.k6.io/deb stable main" \\
  | sudo tee /etc/apt/sources.list.d/k6.list
sudo apt-get update && sudo apt-get install k6

# Docker
docker run --rm -i grafana/k6 run - < script.js`}
                    </pre>
                  </div>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">3. Your First k6 Script</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    A basic k6 script is just a JavaScript file with a default export function. Here's a simple load test for an API:
                  </p>
                  <div className="bg-card border-2 border-foreground/10 rounded-xl p-4 sm:p-6 mb-4 overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
{`import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 20 },   // ramp up to 20 users
    { duration: '1m', target: 20 },     // hold at 20 users
    { duration: '10s', target: 0 },     // ramp down
  ],
};

export default function () {
  const res = http.get('https://api.example.com/products');

  check(res, {
    'status is 200': (r) => r.status === 200,
    'response time < 500ms': (r) => r.timings.duration < 500,
  });

  sleep(1);
}`}
                    </pre>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Run it with <code className="bg-muted px-2 py-0.5 rounded text-sm">k6 run script.js</code> and you'll immediately see metrics like request duration, throughput, and error rate.
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">4. Understanding k6 Metrics</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    After a test run, k6 outputs a detailed summary. The most important metrics to watch:
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {[
                      { metric: "http_req_duration", desc: "Total time for the request (DNS + connect + TLS + send + wait + receive)" },
                      { metric: "http_req_failed", desc: "Percentage of requests that returned non-2xx responses" },
                      { metric: "http_reqs", desc: "Total number of HTTP requests generated" },
                      { metric: "iterations", desc: "Number of times the default function executed" },
                      { metric: "vus", desc: "Current number of active virtual users" },
                      { metric: "checks", desc: "Rate of successful checks (assertions)" },
                    ].map(item => (
                      <div key={item.metric} className="bg-card border-2 border-foreground/10 rounded-xl p-4">
                        <code className="text-primary font-bold text-sm">{item.metric}</code>
                        <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">5. Thresholds - Automated Pass/Fail</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Thresholds let you define performance criteria. If any threshold fails, k6 exits with a non-zero code - perfect for CI/CD gates:
                  </p>
                  <div className="bg-card border-2 border-foreground/10 rounded-xl p-4 sm:p-6 mb-4 overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
{`export const options = {
  stages: [
    { duration: '2m', target: 100 },
    { duration: '3m', target: 100 },
    { duration: '1m', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<500'],   // 95% of requests under 500ms
    http_req_failed: ['rate<0.01'],     // less than 1% errors
    checks: ['rate>0.99'],             // 99%+ checks passing
  },
};`}
                    </pre>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    This is one of k6's biggest advantages - you can enforce SLAs directly in your test scripts without external tools.
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">6. Testing Scenarios</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    k6 supports multiple named scenarios for complex test patterns. You can simulate different user behaviors simultaneously:
                  </p>
                  <div className="bg-card border-2 border-foreground/10 rounded-xl p-4 sm:p-6 mb-4 overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
{`export const options = {
  scenarios: {
    browse_products: {
      executor: 'ramping-vus',
      startVUs: 0,
      stages: [
        { duration: '1m', target: 50 },
        { duration: '3m', target: 50 },
        { duration: '1m', target: 0 },
      ],
      exec: 'browseProducts',
    },
    checkout_flow: {
      executor: 'constant-arrival-rate',
      rate: 10,
      timeUnit: '1s',
      duration: '5m',
      preAllocatedVUs: 20,
      exec: 'checkout',
    },
  },
};

export function browseProducts() {
  http.get('https://api.example.com/products');
  sleep(2);
}

export function checkout() {
  http.post('https://api.example.com/checkout', 
    JSON.stringify({ productId: 1, quantity: 1 }),
    { headers: { 'Content-Type': 'application/json' } }
  );
  sleep(1);
}`}
                    </pre>
                  </div>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">7. Load Testing Patterns</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Different testing patterns reveal different issues. Here are the key patterns to run with k6:
                  </p>
                  <div className="space-y-4">
                    {[
                      {
                        name: "Smoke Test",
                        desc: "Minimal load (1-2 VUs) to verify the script works correctly before scaling up.",
                        config: "{ duration: '1m', target: 1 }"
                      },
                      {
                        name: "Load Test",
                        desc: "Normal expected load to validate performance under typical conditions.",
                        config: "{ duration: '5m', target: 100 }"
                      },
                      {
                        name: "Stress Test",
                        desc: "Push beyond normal load to find the breaking point of your system.",
                        config: "{ duration: '10m', target: 500 }"
                      },
                      {
                        name: "Spike Test",
                        desc: "Sudden burst of traffic to test auto-scaling and recovery behavior.",
                        config: "Ramp from 0 to 1000 VUs in 10s, hold briefly, then drop"
                      },
                      {
                        name: "Soak Test",
                        desc: "Sustained load over hours to detect memory leaks and degradation.",
                        config: "{ duration: '4h', target: 50 }"
                      },
                    ].map(pattern => (
                      <div key={pattern.name} className="bg-card border-2 border-foreground/10 rounded-xl p-4 sm:p-5">
                        <h3 className="font-heading font-bold text-foreground mb-1">{pattern.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{pattern.desc}</p>
                        <code className="text-xs text-primary bg-muted px-2 py-1 rounded">{pattern.config}</code>
                      </div>
                    ))}
                  </div>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">8. CI/CD Integration</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    k6 shines in automated pipelines. Here's a GitHub Actions workflow that runs load tests on every deployment:
                  </p>
                  <div className="bg-card border-2 border-foreground/10 rounded-xl p-4 sm:p-6 mb-4 overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
{`name: Performance Tests

on:
  push:
    branches: [main]

jobs:
  load-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Install k6
        run: |
          sudo gpg -k
          sudo gpg --no-default-keyring --keyring /usr/share/keyrings/k6-archive-keyring.gpg \\
            --keyserver hkp://keyserver.ubuntu.com:80 \\
            --recv-keys C5AD17C747E3415A3642D57D77C6C491D6AC1D68
          echo "deb [signed-by=/usr/share/keyrings/k6-archive-keyring.gpg] \\
            https://dl.k6.io/deb stable main" | sudo tee /etc/apt/sources.list.d/k6.list
          sudo apt-get update && sudo apt-get install k6

      - name: Run load tests
        run: k6 run --out json=results.json tests/load-test.js

      - name: Upload results
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: k6-results
          path: results.json`}
                    </pre>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    If any threshold fails, the pipeline stops - preventing slow or unstable code from reaching production.
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">9. Visualizing Results with Grafana</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    For deeper analysis, stream k6 results to Grafana via InfluxDB or Prometheus:
                  </p>
                  <div className="bg-card border-2 border-foreground/10 rounded-xl p-4 sm:p-6 mb-4 overflow-x-auto">
                    <pre className="text-sm text-foreground whitespace-pre-wrap">
{`# Output to InfluxDB
k6 run --out influxdb=http://localhost:8086/k6 script.js

# Output to Prometheus (via Remote Write)
K6_PROMETHEUS_RW_SERVER_URL=http://localhost:9090/api/v1/write \\
  k6 run -o experimental-prometheus-rw script.js

# Output to Grafana Cloud k6
k6 cloud run script.js`}
                    </pre>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Grafana dashboards let you track trends over time, compare test runs, and spot regressions before they hit users.
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">10. Common Mistakes to Avoid</h2>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">1.</span>
                      <span><strong>Testing from a single location</strong> - your office network isn't representative of real user latency</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">2.</span>
                      <span><strong>Not using sleep()</strong> - without pauses, you're simulating bots, not humans</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">3.</span>
                      <span><strong>Ignoring ramp-up time</strong> - jumping straight to full load gives unrealistic results</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">4.</span>
                      <span><strong>Only testing happy paths</strong> - test error scenarios and edge cases too</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">5.</span>
                      <span><strong>Running against production without warning</strong> - always coordinate with your team</span>
                    </li>
                  </ul>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">Conclusion</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    k6 is one of the best tools available for performance testing today. It's lightweight, scriptable, and fits naturally into modern development workflows. Whether you're a QA engineer validating SLAs or a developer preventing performance regressions, k6 gives you the power to catch issues before they impact users.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Start with smoke tests, graduate to load and stress tests, and eventually integrate everything into your CI/CD pipeline. Your future self (and your users) will thank you.
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <div className="bg-primary/5 border-2 border-primary/20 rounded-2xl p-6 md:p-8 text-center">
                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">Need help with performance testing?</h3>
                  <p className="text-muted-foreground mb-6">
                    I help teams set up k6 load testing pipelines, identify bottlenecks, and build reliable performance testing workflows.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <Button asChild>
                      <Link to="/qa-engineer-sarajevo">About Me</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link to="/blog/performance-testing-guide-tools-workflow">Performance Testing Guide</Link>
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

export default K6LoadTestingGuide;
