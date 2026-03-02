import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";

const WhySeoMatters = () => {
  return (
    <>
      <Helmet>
        <title>Why SEO Matters: A Developer's Guide to Search Engine Optimization | Semir Kahvedžić</title>
        <meta name="description" content="Learn why SEO is critical for your website's success. Practical tips on technical SEO, structured data, Core Web Vitals, and how developers can boost organic traffic." />
        <link rel="canonical" href="https://portfoliosemir.com/blog/why-seo-matters-for-your-website" />
        <meta property="og:title" content="Why SEO Matters: A Developer's Guide to Search Engine Optimization" />
        <meta property="og:description" content="Practical guide on why SEO is critical and how developers can optimize websites for search engines." />
        <meta property="og:url" content="https://portfoliosemir.com/blog/why-seo-matters-for-your-website" />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content="Why SEO Matters: A Developer's Guide to Search Engine Optimization" />
        <meta name="twitter:description" content="Practical guide on why SEO is critical and how developers can optimize websites for search engines." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "Why SEO Matters: A Developer's Guide to Search Engine Optimization",
            "description": "Practical guide on why SEO is critical and how developers can optimize websites for search engines.",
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
            "url": "https://portfoliosemir.com/blog/why-seo-matters-for-your-website",
            "image": "https://portfoliosemir.com/og-image.png",
            "keywords": ["SEO", "search engine optimization", "technical SEO", "Core Web Vitals", "structured data"],
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://portfoliosemir.com/blog/why-seo-matters-for-your-website"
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
              { "@type": "ListItem", "position": 3, "name": "Why SEO Matters for Your Website" }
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
                <Badge variant="secondary">SEO</Badge>
                <Badge variant="secondary">Web Development</Badge>
                <Badge variant="secondary">Technical SEO</Badge>
              </div>
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-foreground">
                Why SEO Matters: A Developer's Guide to Search Engine Optimization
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
                  9 min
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
                  You can build the most beautiful, feature-rich website in the world - but if no one can find it on Google, 
                  it might as well not exist. As a <Link to="/qa-engineer-sarajevo" className="text-primary hover:underline">QA Engineer and web developer</Link>, 
                  I've seen firsthand how SEO transforms a website from invisible to indispensable. Here's why SEO matters 
                  and how you can get it right.
                </p>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">1. What is SEO and Why Should You Care?</h2>
                <p className="text-muted-foreground mb-4">
                  Search Engine Optimization (SEO) is the practice of optimizing your website so search engines like Google 
                  can understand, index, and rank your content. Over <strong>90% of online experiences begin with a search engine</strong>, 
                  making SEO one of the highest-ROI marketing strategies available.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Organic traffic is free:</strong> Unlike paid ads, SEO traffic doesn't cost per click</li>
                  <li><strong>Builds credibility:</strong> Users trust organic results more than advertisements</li>
                  <li><strong>Compounds over time:</strong> A well-optimized page can drive traffic for years</li>
                  <li><strong>Competitive advantage:</strong> If your competitors rank higher, they get your potential customers</li>
                </ul>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">2. Technical SEO: The Foundation</h2>
                <p className="text-muted-foreground mb-4">
                  Technical SEO ensures search engines can crawl and index your site effectively. Without it, 
                  even the best content won't rank. Here are the essentials:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <ul className="space-y-3 text-muted-foreground">
                    <li><strong>Semantic HTML:</strong> Use proper tags like <code>&lt;main&gt;</code>, <code>&lt;article&gt;</code>, <code>&lt;nav&gt;</code>, and <code>&lt;header&gt;</code> - search engines understand structure</li>
                    <li><strong>Meta Tags:</strong> Unique <code>&lt;title&gt;</code> (under 60 chars) and <code>&lt;meta description&gt;</code> (under 160 chars) for every page</li>
                    <li><strong>Canonical URLs:</strong> Prevent duplicate content issues with <code>&lt;link rel="canonical"&gt;</code></li>
                    <li><strong>XML Sitemap:</strong> Submit a sitemap to Google Search Console so all pages get discovered</li>
                    <li><strong>robots.txt:</strong> Control which pages search engines can and cannot crawl</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">3. Structured Data (JSON-LD)</h2>
                <p className="text-muted-foreground mb-4">
                  Structured data helps Google understand your content and can unlock rich snippets in search results - 
                  like star ratings, FAQs, breadcrumbs, and article metadata.
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <pre className="text-sm text-muted-foreground overflow-x-auto"><code>{`// Example: BlogPosting schema
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "Your Blog Post Title",
  "author": {
    "@type": "Person",
    "name": "Your Name"
  },
  "datePublished": "2026-02-18",
  "description": "A concise summary...",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://yoursite.com/blog/post"
  }
}`}</code></pre>
                </div>
                <p className="text-muted-foreground mb-6">
                  Common schema types include: <strong>BlogPosting</strong>, <strong>FAQPage</strong>, <strong>BreadcrumbList</strong>, 
                  <strong> ProfessionalService</strong>, and <strong>Person</strong>. Validate your structured data using{" "}
                  <a href="https://search.google.com/test/rich-results" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Google's Rich Results Test
                  </a>.
                </p>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">4. Core Web Vitals & Page Speed</h2>
                <p className="text-muted-foreground mb-4">
                  Google uses Core Web Vitals as ranking signals. These measure real-world user experience:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <ul className="space-y-3 text-muted-foreground">
                    <li><strong>LCP (Largest Contentful Paint):</strong> Should be under 2.5 seconds - optimize images, use lazy loading</li>
                    <li><strong>INP (Interaction to Next Paint):</strong> Should be under 200ms - minimize JavaScript blocking</li>
                    <li><strong>CLS (Cumulative Layout Shift):</strong> Should be under 0.1 - set explicit image dimensions, avoid layout shifts</li>
                  </ul>
                </div>
                <p className="text-muted-foreground mb-6">
                  Practical tips to improve performance: use WebP images, implement code splitting (lazy loading routes), 
                  minify CSS/JS, and leverage browser caching. Tools like{" "}
                  <a href="https://pagespeed.web.dev/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    PageSpeed Insights
                  </a>{" "}
                  help you measure and improve these metrics.
                </p>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">5. On-Page SEO Best Practices</h2>
                <p className="text-muted-foreground mb-4">
                  On-page SEO is about making each page as relevant and useful as possible:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>One H1 per page:</strong> It should clearly describe the page topic</li>
                  <li><strong>Descriptive URLs:</strong> Use <code>/blog/why-seo-matters</code> not <code>/blog/post-123</code></li>
                  <li><strong>Image alt text:</strong> Every image needs a descriptive alt attribute for accessibility and SEO</li>
                  <li><strong>Internal linking:</strong> Link between your own pages to help Google discover content and spread authority</li>
                  <li><strong>Mobile-first design:</strong> Google uses mobile-first indexing - your site must work perfectly on mobile</li>
                  <li><strong>Content quality:</strong> Write for humans first, search engines second. Solve real problems.</li>
                </ul>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">6. Common SEO Mistakes to Avoid</h2>
                <p className="text-muted-foreground mb-4">
                  Even experienced developers make these SEO mistakes:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Duplicate canonical tags:</strong> Having multiple canonical links confuses search engines</li>
                  <li><strong>Missing meta descriptions:</strong> Google may generate one, but it won't be optimized for clicks</li>
                  <li><strong>Blocking CSS/JS in robots.txt:</strong> Search engines need to render your pages fully</li>
                  <li><strong>Ignoring mobile UX:</strong> Over 60% of searches happen on mobile devices</li>
                  <li><strong>Slow page speed:</strong> Users bounce after 3 seconds of loading - and Google notices</li>
                  <li><strong>No HTTPS:</strong> Google penalizes non-secure sites in rankings</li>
                </ul>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">7. SEO Tools Every Developer Should Know</h2>
                <p className="text-muted-foreground mb-4">
                  These free tools will help you monitor and improve your SEO:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-6">
                  <ul className="space-y-3 text-muted-foreground">
                    <li><strong>Google Search Console:</strong> Monitor indexing, see search queries, submit sitemaps</li>
                    <li><strong>PageSpeed Insights:</strong> Measure Core Web Vitals and get optimization suggestions</li>
                    <li><strong>Rich Results Test:</strong> Validate your structured data markup</li>
                    <li><strong>Lighthouse:</strong> Built into Chrome DevTools - audit SEO, performance, and accessibility</li>
                    <li><strong>Screaming Frog:</strong> Crawl your site to find broken links, missing tags, and duplicates</li>
                  </ul>
                </div>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">8. SEO and QA: A Natural Partnership</h2>
                <p className="text-muted-foreground mb-4">
                  As a QA engineer, SEO validation fits naturally into my testing workflow. I check for:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li>Correct meta tags and canonical URLs on every page</li>
                  <li>Valid structured data that passes Google's validator</li>
                  <li>Proper heading hierarchy (H1 → H2 → H3)</li>
                  <li>Image alt attributes and lazy loading</li>
                  <li>Mobile responsiveness across devices</li>
                  <li>Page speed within Core Web Vitals thresholds</li>
                </ul>
                <p className="text-muted-foreground mb-4">
                  Tools like <Link to="/blog/sonarqube-code-quality-testing-guide" className="text-primary hover:underline">SonarQube</Link> catch 
                  code quality issues, while <Link to="/blog/playwright-automation-testing-example" className="text-primary hover:underline">Playwright</Link> can 
                  automate SEO checks as part of your CI/CD pipeline.
                </p>

                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">Conclusion</h2>
                <p className="text-muted-foreground mb-8">
                  SEO isn't optional - it's a fundamental part of building a successful website. By investing in technical SEO, 
                  creating quality content, and monitoring your performance, you ensure your site reaches the people who need it. 
                  Whether you're building a portfolio, a blog, or a SaaS product, SEO should be part of your development process 
                  from day one. Combine it with{" "}
                  <Link to="/blog/how-i-test-web-apps-qa-engineer-sarajevo" className="text-primary hover:underline">
                    comprehensive QA testing
                  </Link>{" "}
                  for the best results.
                </p>
              </ScrollReveal>

              <ScrollReveal delay={200}>
                <div className="bg-muted/30 border-2 border-foreground/10 rounded-2xl p-6 md:p-8 mt-12">
                  <h3 className="text-xl font-heading font-bold mb-4 text-foreground">Need SEO & QA Help?</h3>
                  <p className="text-muted-foreground mb-6">
                    I help teams optimize their websites for search engines while ensuring quality through 
                    comprehensive testing. Let's make your site fast, accessible, and discoverable.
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

        <RelatedPosts currentSlug="why-seo-matters-for-your-website" />

        <Footer />
      </main>
    </>
  );
};

export default WhySeoMatters;