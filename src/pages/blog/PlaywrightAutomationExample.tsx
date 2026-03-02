import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";

const PlaywrightAutomationExample = () => {
  return (
    <>
      <Helmet>
        <title>Playwright Automation Testing Example (Real Test Framework) | Semir Kahvedžić</title>
        <meta name="description" content="Step-by-step guide to building a Playwright test automation framework. Includes real code examples, project structure, CI/CD integration, and best practices." />
        <link rel="canonical" href="https://portfoliosemir.com/blog/playwright-automation-testing-example" />
        <meta property="og:title" content="Playwright Automation Testing Example (Real Test Framework)" />
        <meta property="og:description" content="Step-by-step guide to building a Playwright test automation framework with real code examples." />
        <meta property="og:url" content="https://portfoliosemir.com/blog/playwright-automation-testing-example" />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content="Playwright Automation Testing Example (Real Test Framework)" />
        <meta name="twitter:description" content="Step-by-step guide to building a Playwright test automation framework." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "Playwright Automation Testing Example (Real Test Framework)",
            "description": "Step-by-step guide to building a Playwright test automation framework.",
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
            "datePublished": "2026-01-15",
            "dateModified": "2026-01-15",
            "url": "https://portfoliosemir.com/blog/playwright-automation-testing-example",
            "image": "https://portfoliosemir.com/og-image.png",
            "keywords": ["Playwright", "automation testing", "TypeScript", "test framework", "CI/CD"],
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://portfoliosemir.com/blog/playwright-automation-testing-example"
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
              { "@type": "ListItem", "position": 3, "name": "Playwright Automation Testing Example" }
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
                <Badge variant="secondary">Playwright</Badge>
                <Badge variant="secondary">Automation</Badge>
                <Badge variant="secondary">TypeScript</Badge>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-foreground">
                Playwright Automation Testing Example (Real Test Framework)
              </h1>
              
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm sm:text-base text-muted-foreground">
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <User className="w-4 h-4" />
                  <Link to="/qa-engineer-sarajevo" className="hidden xs:inline hover:text-primary transition-colors">Semir Kahvedžić</Link>
                  <Link to="/qa-engineer-sarajevo" className="xs:hidden hover:text-primary transition-colors">S. Kahvedžić</Link>
                </span>
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <Calendar className="w-4 h-4" />
                  <span className="hidden sm:inline">January 15, 2026</span>
                  <span className="sm:hidden">Jan 15, 2026</span>
                </span>
                <span className="flex items-center gap-1.5 sm:gap-2">
                  <Clock className="w-4 h-4" />
                  12 min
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
                  Playwright has become my go-to tool for test automation. As a <Link to="/qa-engineer-sarajevo" className="text-primary hover:underline">QA Engineer</Link>, 
                  I've built numerous automation frameworks using Playwright. In this guide, I'll show you how to set up 
                  a production-ready test framework from scratch.
                </p>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">Why Playwright?</h2>
                <p className="text-muted-foreground mb-4">
                  Before diving into code, here's why I recommend Playwright for <Link to="/qa-testing-sarajevo" className="text-primary hover:underline">automation testing</Link>:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li>Cross-browser support (Chromium, Firefox, WebKit)</li>
                  <li>Auto-wait mechanisms reduce flaky tests</li>
                  <li>Excellent TypeScript support</li>
                  <li>Built-in test runner with parallel execution</li>
                  <li>Powerful debugging tools (Trace Viewer, Inspector)</li>
                  <li>Network interception and mocking</li>
                </ul>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">Project Structure</h2>
                <p className="text-muted-foreground mb-4">
                  Here's my recommended project structure for a scalable Playwright framework:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6 font-mono text-sm">
                  <pre className="text-muted-foreground overflow-x-auto">{`playwright-framework/
├── tests/
│   ├── auth/
│   │   └── login.spec.ts
│   ├── dashboard/
│   │   └── dashboard.spec.ts
│   └── api/
│       └── users.spec.ts
├── pages/
│   ├── BasePage.ts
│   ├── LoginPage.ts
│   └── DashboardPage.ts
├── fixtures/
│   └── test-fixtures.ts
├── utils/
│   ├── helpers.ts
│   └── test-data.ts
├── playwright.config.ts
└── package.json`}</pre>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">Setting Up the Project</h2>
                <p className="text-muted-foreground mb-4">
                  Start by initializing a new Playwright project:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6 font-mono text-sm">
                  <pre className="text-muted-foreground overflow-x-auto">{`npm init playwright@latest
# Choose TypeScript
# Add GitHub Actions workflow
# Install browsers`}</pre>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">Page Object Model Example</h2>
                <p className="text-muted-foreground mb-4">
                  I always use the Page Object Model (POM) pattern for maintainable tests:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6 font-mono text-sm">
                  <pre className="text-muted-foreground overflow-x-auto">{`// pages/LoginPage.ts
import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.getByLabel('Email');
    this.passwordInput = page.getByLabel('Password');
    this.submitButton = page.getByRole('button', { name: 'Sign in' });
  }

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}`}</pre>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">Writing Tests</h2>
                <p className="text-muted-foreground mb-4">
                  Here's a complete test example using the page object:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6 font-mono text-sm">
                  <pre className="text-muted-foreground overflow-x-auto">{`// tests/auth/login.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('Login functionality', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('successful login with valid credentials', async ({ page }) => {
    await loginPage.login('user@example.com', 'password123');
    await expect(page).toHaveURL('/dashboard');
    await expect(page.getByText('Welcome back')).toBeVisible();
  });

  test('shows error for invalid credentials', async ({ page }) => {
    await loginPage.login('invalid@example.com', 'wrongpassword');
    await expect(page.getByText('Invalid credentials')).toBeVisible();
  });
});`}</pre>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">CI/CD Integration</h2>
                <p className="text-muted-foreground mb-4">
                  Integrate with GitHub Actions for automated test runs:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6 font-mono text-sm">
                  <pre className="text-muted-foreground overflow-x-auto">{`# .github/workflows/playwright.yml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test
      - uses: actions/upload-artifact@v4
        if: failure()
        with:
          name: playwright-report
          path: playwright-report/`}</pre>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">Best Practices</h2>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li>Use descriptive test names that explain the expected behavior</li>
                  <li>Keep tests independent-each test should set up its own state</li>
                  <li>Use fixtures for common setup and teardown</li>
                  <li>Avoid hard-coded waits; use Playwright's auto-wait</li>
                  <li>Run tests in parallel for faster feedback</li>
                  <li>Use trace on first retry for debugging failures</li>
                </ul>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">Conclusion</h2>
                <p className="text-muted-foreground mb-8">
                  This framework structure has served me well across multiple projects. For a complete 
                  manual testing approach to complement your automation, check out my 
                  <Link to="/blog/manual-testing-checklist-web-apps" className="text-primary hover:underline"> manual testing checklist</Link>.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="bg-muted/30 border-2 border-foreground/10 rounded-2xl p-6 md:p-8 mt-12">
                  <h3 className="text-xl font-heading font-bold mb-4 text-foreground">Need Automation Help?</h3>
                  <p className="text-muted-foreground mb-6">
                    I help teams set up Playwright automation frameworks, write test suites, and integrate 
                    testing into CI/CD pipelines. Let's discuss your automation needs.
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

        <RelatedPosts currentSlug="playwright-automation-testing-example" />

        <Footer />
      </main>
    </>
  );
};

export default PlaywrightAutomationExample;