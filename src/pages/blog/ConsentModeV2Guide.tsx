import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";

const ConsentModeV2Guide = () => {
  return (
    <>
      <Helmet>
        <title>Consent Mode v2 Guide: GTM, Google Analytics & Search Console | Semir Kahvedžić</title>
        <meta name="description" content="Complete guide to implementing Google Consent Mode v2 with Google Tag Manager, Analytics 4, and Search Console. Learn setup, testing, and compliance best practices." />
        <link rel="canonical" href="https://portfoliosemir.com/blog/consent-mode-v2-gtm-analytics-guide" />
        <meta property="og:title" content="Consent Mode v2 Guide: GTM, Google Analytics & Search Console" />
        <meta property="og:description" content="Learn how to implement Consent Mode v2 with GTM, GA4, and Search Console for GDPR/ePrivacy compliance." />
        <meta property="og:url" content="https://portfoliosemir.com/blog/consent-mode-v2-gtm-analytics-guide" />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content="Consent Mode v2 Guide: GTM, Google Analytics & Search Console" />
        <meta name="twitter:description" content="Learn how to implement Consent Mode v2 with GTM, GA4, and Search Console for GDPR/ePrivacy compliance." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "Consent Mode v2 Guide: GTM, Google Analytics & Search Console",
            "description": "Complete guide to implementing Google Consent Mode v2 with Google Tag Manager, Analytics 4, and Search Console.",
            "author": {
              "@type": "Person",
              "name": "Semir Kahvedžić",
              "jobTitle": "QA Engineer",
              "url": "https://portfoliosemir.com"
            },
            "datePublished": "2026-02-23",
            "dateModified": "2026-02-23",
            "url": "https://portfoliosemir.com/blog/consent-mode-v2-gtm-analytics-guide",
            "publisher": {
              "@type": "Person",
              "name": "Semir Kahvedžić"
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
              { "@type": "ListItem", "position": 3, "name": "Consent Mode v2 Guide" }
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
              <Link to="/blog" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-8">
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>

              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">Consent Mode</Badge>
                <Badge variant="secondary">GTM</Badge>
                <Badge variant="secondary">Google Analytics</Badge>
                <Badge variant="secondary">Privacy</Badge>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">
                Consent Mode v2: GTM, Google Analytics & Search Console Guide
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <Link to="/qa-engineer-sarajevo" className="hover:text-primary transition-colors">Semir Kahvedžić</Link>
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  February 23, 2026
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  11 min read
                </span>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Article Content */}
        <article className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto prose-custom">

              <ScrollReveal>
                <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                  With stricter privacy regulations like GDPR and ePrivacy, websites must handle user consent properly before tracking. 
                  Google's <strong>Consent Mode v2</strong> bridges the gap between privacy compliance and data collection - allowing 
                  Google Tag Manager, Analytics 4, and Search Console to work together seamlessly while respecting user choices.
                </p>
              </ScrollReveal>

              {/* Section 1 */}
              <ScrollReveal>
                <section className="mb-12">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    🔐 What Is Consent Mode v2?
                  </h2>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Consent Mode v2 is Google's updated framework that lets you adjust how Google tags behave based on user consent status. 
                    Instead of blocking tags entirely when consent is denied, it sends <strong>cookieless pings</strong> to Google, 
                    enabling behavioral and conversion modeling without storing personal data.
                  </p>
                  <div className="bg-muted/50 border-2 border-foreground/10 rounded-xl p-6 mb-4">
                    <h3 className="font-heading font-bold text-foreground mb-3">Key Consent Types:</h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold mt-0.5">•</span>
                        <span><strong>analytics_storage</strong> - Controls cookies for analytics (e.g., Google Analytics)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold mt-0.5">•</span>
                        <span><strong>ad_storage</strong> - Controls cookies for advertising purposes</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold mt-0.5">•</span>
                        <span><strong>ad_user_data</strong> - Controls sending user data to Google for ads (new in v2)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary font-bold mt-0.5">•</span>
                        <span><strong>ad_personalization</strong> - Controls personalized advertising (new in v2)</span>
                      </li>
                    </ul>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    The two new parameters - <code className="bg-muted px-2 py-0.5 rounded text-sm">ad_user_data</code> and <code className="bg-muted px-2 py-0.5 rounded text-sm">ad_personalization</code> - 
                    are what make it "v2." They're <strong>required</strong> for any site serving users in the EEA (European Economic Area) 
                    that uses Google Ads or sends audience data to Google.
                  </p>
                </section>
              </ScrollReveal>

              {/* Section 2 */}
              <ScrollReveal>
                <section className="mb-12">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    ⚙️ Setting Up Consent Mode v2 with Google Tag Manager
                  </h2>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    GTM is the central hub for managing Consent Mode. Here's the step-by-step process:
                  </p>

                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">Step 1: Set Default Consent State</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Before any tags fire, you need to define the default consent state. This should run on every page load, 
                    <strong> before</strong> GTM loads any tracking tags.
                  </p>
                  <div className="bg-foreground/5 border-2 border-foreground/10 rounded-xl p-4 mb-6 overflow-x-auto">
                    <pre className="text-sm text-foreground font-mono whitespace-pre">
{`// Default consent - deny everything until user interacts
gtag('consent', 'default', {
  'analytics_storage': 'denied',
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'wait_for_update': 500  // Wait for CMP
});`}
                    </pre>
                  </div>

                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">Step 2: Connect Your CMP (Consent Management Platform)</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    A CMP like <strong>Silktide</strong>, <strong>Cookiebot</strong>, or <strong>OneTrust</strong> presents the cookie banner 
                    to users and communicates their choices back to GTM. Most CMPs have built-in GTM templates that automatically call:
                  </p>
                  <div className="bg-foreground/5 border-2 border-foreground/10 rounded-xl p-4 mb-6 overflow-x-auto">
                    <pre className="text-sm text-foreground font-mono whitespace-pre">
{`// When user accepts analytics cookies
gtag('consent', 'update', {
  'analytics_storage': 'granted'
});

// When user accepts all cookies
gtag('consent', 'update', {
  'analytics_storage': 'granted',
  'ad_storage': 'granted',
  'ad_user_data': 'granted',
  'ad_personalization': 'granted'
});`}
                    </pre>
                  </div>

                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">Step 3: Configure GTM Tags with Consent Checks</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    In GTM, each tag has a <strong>Consent Settings</strong> section. For Google Analytics (GA4) tags, set:
                  </p>
                  <ul className="space-y-2 text-muted-foreground mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Built-in Consent:</strong> analytics_storage (automatic for GA4 tags)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Additional Consent:</strong> Add ad_user_data and ad_personalization if using Google Ads</span>
                    </li>
                  </ul>
                  <p className="text-muted-foreground leading-relaxed">
                    When consent is denied, GA4 still sends cookieless pings. Google uses these for <strong>behavioral modeling</strong> - 
                    estimating metrics like sessions and conversions without identifying individual users.
                  </p>
                </section>
              </ScrollReveal>

              {/* Section 3 */}
              <ScrollReveal>
                <section className="mb-12">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    📊 How Consent Mode v2 Affects Google Analytics 4
                  </h2>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    With Consent Mode enabled, GA4 operates in two modes:
                  </p>
                  <div className="grid gap-4 md:grid-cols-2 mb-6">
                    <div className="bg-muted/50 border-2 border-foreground/10 rounded-xl p-5">
                      <h4 className="font-heading font-bold text-foreground mb-2">✅ Consent Granted</h4>
                      <p className="text-sm text-muted-foreground">
                        Full tracking with cookies. All data collected normally - sessions, events, conversions, user properties.
                      </p>
                    </div>
                    <div className="bg-muted/50 border-2 border-foreground/10 rounded-xl p-5">
                      <h4 className="font-heading font-bold text-foreground mb-2">🚫 Consent Denied</h4>
                      <p className="text-sm text-muted-foreground">
                        Cookieless pings sent. No cookies stored. Google uses <strong>behavioral modeling</strong> to fill data gaps in reports.
                      </p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    The modeling feature requires a minimum threshold of traffic - Google needs enough consented data to build accurate models. 
                    For smaller sites, you may see data gaps if most users deny consent.
                  </p>
                  <div className="bg-primary/10 border-2 border-primary/20 rounded-xl p-5 mb-4">
                    <p className="text-foreground font-semibold mb-1">💡 Pro Tip</p>
                    <p className="text-muted-foreground text-sm">
                      In GA4, go to <strong>Admin → Data Collection → Advanced Settings</strong> to verify that Consent Mode 
                      signals are being received. You should see a green checkmark next to "Consent mode is active."
                    </p>
                  </div>
                </section>
              </ScrollReveal>

              {/* Section 4 */}
              <ScrollReveal>
                <section className="mb-12">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    🔍 Google Search Console & Consent Mode
                  </h2>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Search Console itself doesn't rely on cookies - it uses Googlebot to crawl your site. However, Consent Mode 
                    indirectly affects Search Console in important ways:
                  </p>
                  <ul className="space-y-3 text-muted-foreground mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Core Web Vitals data:</strong> CWV metrics in Search Console come from the Chrome User Experience Report (CrUX), 
                      which relies on user consent. If users deny analytics cookies, their performance data won't be included in CrUX.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Referral data accuracy:</strong> When analytics_storage is denied, GA4 can't attribute traffic sources properly, 
                      leading to discrepancies between Search Console clicks and GA4 organic sessions.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Indexing is unaffected:</strong> Googlebot doesn't execute consent banners, so your indexing, 
                      crawling, and sitemap processing work normally regardless of Consent Mode settings.</span>
                    </li>
                  </ul>
                </section>
              </ScrollReveal>

              {/* Section 5 */}
              <ScrollReveal>
                <section className="mb-12">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    🧪 Testing Your Consent Mode Implementation
                  </h2>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Proper testing is critical. Here's how to verify everything works:
                  </p>

                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">1. GTM Preview Mode</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Use GTM's <strong>Preview mode</strong> (Tag Assistant) to inspect consent state changes in real-time. 
                    Look for the "Consent" tab in each event - it shows which consent types are granted or denied.
                  </p>

                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">2. Browser DevTools</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Open the Network tab and filter for <code className="bg-muted px-2 py-0.5 rounded text-sm">collect</code> requests to Google. 
                    Check the <code className="bg-muted px-2 py-0.5 rounded text-sm">gcs</code> parameter in the request URL:
                  </p>
                  <div className="bg-foreground/5 border-2 border-foreground/10 rounded-xl p-4 mb-6 overflow-x-auto">
                    <pre className="text-sm text-foreground font-mono whitespace-pre">
{`gcs=G100  → analytics denied, ads denied
gcs=G110  → analytics granted, ads denied
gcs=G111  → analytics granted, ads granted
gcs=G101  → analytics denied, ads granted`}
                    </pre>
                  </div>

                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">3. GA4 DebugView</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Enable <strong>DebugView</strong> in GA4 to see events arriving in real-time. Events from denied consent 
                    will appear with a consent indicator, confirming that cookieless pings are working.
                  </p>
                </section>
              </ScrollReveal>

              {/* Section 6 */}
              <ScrollReveal>
                <section className="mb-12">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    🚨 Common Mistakes to Avoid
                  </h2>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">1.</span>
                      <span><strong>Loading GTM before setting default consent:</strong> The <code className="bg-muted px-2 py-0.5 rounded text-sm">gtag('consent', 'default', ...)</code> call 
                      must execute <em>before</em> the GTM container script loads. Otherwise, tags fire before consent is checked.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">2.</span>
                      <span><strong>Missing ad_user_data and ad_personalization:</strong> Forgetting the two new v2 parameters means 
                      you're not fully compliant. Google Ads will show warnings in your account.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">3.</span>
                      <span><strong>Not handling the "reject" action:</strong> When users explicitly reject cookies, your CMP must 
                      call <code className="bg-muted px-2 py-0.5 rounded text-sm">gtag('consent', 'update', ...)</code> with 'denied' values - not just ignore the action.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">4.</span>
                      <span><strong>Assuming Search Console data is unaffected:</strong> While indexing works fine, CWV and traffic 
                      attribution are impacted by consent rates.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">5.</span>
                      <span><strong>Not testing across regions:</strong> Consent banners may behave differently for EEA vs. non-EEA users. 
                      Test with VPN or GTM's geo-targeting features.</span>
                    </li>
                  </ul>
                </section>
              </ScrollReveal>

              {/* Section 7 */}
              <ScrollReveal>
                <section className="mb-12">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    📋 Implementation Checklist
                  </h2>
                  <div className="bg-muted/50 border-2 border-foreground/10 rounded-xl p-6">
                    <ul className="space-y-3 text-muted-foreground">
                      {[
                        "Set default consent state before GTM loads (all denied)",
                        "Include all 4 consent types: analytics_storage, ad_storage, ad_user_data, ad_personalization",
                        "Connect CMP to update consent on user interaction",
                        "Handle both 'accept' and 'reject' actions with gtag updates",
                        "Persist consent choices in localStorage or cookies",
                        "Configure GTM tags with proper consent checks",
                        "Test with GTM Preview mode and Tag Assistant",
                        "Verify gcs parameter in network requests",
                        "Check GA4 Admin for Consent Mode active status",
                        "Monitor GA4 reports for modeled data indicators",
                        "Review Search Console CWV data for impact"
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-primary mt-0.5">☐</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal>
                <div className="bg-primary/10 border-2 border-primary/20 rounded-2xl p-6 md:p-8 text-center">
                  <h2 className="text-xl md:text-2xl font-heading font-bold mb-3 text-foreground">
                    Need Help with Privacy Compliance?
                  </h2>
                  <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                    I help businesses implement Consent Mode v2 correctly - ensuring compliance without losing valuable analytics data.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Button asChild>
                      <Link to="/qa-testing-sarajevo">View My Services</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link to="/#contact">Get in Touch</Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>

            </div>
          </div>
        </article>

        <RelatedPosts currentSlug="consent-mode-v2-gtm-analytics-guide" />
        <Footer />
      </main>
    </>
  );
};

export default ConsentModeV2Guide;
