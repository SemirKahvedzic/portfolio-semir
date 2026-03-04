import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";

const MobileAppTestingGuide = () => {
  return (
    <>
      <Helmet>
        <title>Mobile App Testing Guide: Strategies, Tools & Real-World Workflows</title>
        <meta name="description" content="Complete guide to mobile app testing - from Appium and BrowserStack to real device testing, responsive checks, and CI/CD integration for Android and iOS." />
        <link rel="canonical" href="https://portfoliosemir.com/blog/mobile-app-testing-guide" />
        <meta property="og:title" content="Mobile App Testing Guide: Strategies, Tools & Real-World Workflows" />
        <meta property="og:description" content="Learn mobile app testing strategies, tools like Appium and BrowserStack, and how to build reliable test pipelines for Android and iOS." />
        <meta property="og:url" content="https://portfoliosemir.com/blog/mobile-app-testing-guide" />
        <meta property="og:type" content="article" />
        <meta name="twitter:title" content="Mobile App Testing Guide: Strategies, Tools & Real-World Workflows" />
        <meta name="twitter:description" content="Learn mobile app testing strategies, tools like Appium and BrowserStack, and how to build reliable test pipelines for Android and iOS." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "Mobile App Testing Guide: Strategies, Tools & Real-World Workflows",
            "description": "Complete guide to mobile app testing - from Appium and BrowserStack to real device testing and CI/CD integration.",
            "author": { "@type": "Person", "name": "Semir Kahvedžić" },
            "datePublished": "2026-03-04",
            "url": "https://portfoliosemir.com/blog/mobile-app-testing-guide"
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://portfoliosemir.com/" },
              { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://portfoliosemir.com/blog" },
              { "@type": "ListItem", "position": 3, "name": "Mobile App Testing Guide" }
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
                <Badge variant="secondary">Mobile Testing</Badge>
                <Badge variant="secondary">Appium</Badge>
                <Badge variant="secondary">BrowserStack</Badge>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground leading-tight">
                📱 Mobile App Testing Guide: <span className="gradient-text">Strategies, Tools & Real-World Workflows</span>
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><User className="w-4 h-4" /><Link to="/qa-engineer-sarajevo" className="hover:text-primary transition-colors">Semir Kahvedžić</Link></span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />March 4, 2026</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />11 min read</span>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Article */}
        <article className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto prose-custom">
              <ScrollReveal>
                <section className="mb-10">
                  <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                    Mobile users now account for over 60% of global web traffic, and native app downloads continue to surge.
                    Yet mobile testing remains one of the most underestimated areas in QA. Device fragmentation, OS updates,
                    network conditions, and touch-based interactions create a testing surface that's fundamentally different
                    from desktop. This guide walks you through everything you need to build a solid mobile testing strategy.
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    🎯 Why Mobile Testing Is Different
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Testing a mobile app is not just "desktop testing on a smaller screen." There are unique challenges that demand specialized approaches:
                  </p>
                  <ul className="space-y-3 text-muted-foreground mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Device fragmentation:</strong> Thousands of Android devices with different screen sizes, resolutions, chipsets, and OS versions. iOS is more controlled but still has multiple active versions.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Network variability:</strong> Users switch between Wi-Fi, 4G, 5G, and offline mode. Your app must handle all of these gracefully.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Touch interactions:</strong> Swipe, pinch, long-press, multi-touch - these gestures need explicit testing. A button that works with a click might fail with a tap.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>Battery and performance:</strong> Mobile apps must be efficient. Memory leaks and excessive CPU usage drain batteries and frustrate users.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary font-bold mt-0.5">•</span>
                      <span><strong>App lifecycle:</strong> Background/foreground transitions, push notifications, deep links, and permission dialogs add complexity that doesn't exist on desktop.</span>
                    </li>
                  </ul>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    🧪 Types of Mobile Testing
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    A complete mobile testing strategy covers several testing types. Here's what you should include:
                  </p>

                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">1. Functional Testing</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Verify that every feature works as expected - login flows, form submissions, navigation, data persistence,
                    and edge cases like empty states or invalid input. This is your foundation.
                  </p>

                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">2. Compatibility Testing</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Test across multiple devices, OS versions, and screen sizes. Don't just test on the latest iPhone - check
                    older Android devices, tablets, and devices with notches or foldable screens.
                  </p>

                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">3. Performance Testing</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Measure app launch time, screen transition speed, memory consumption, and battery drain. Tools like
                    Android Profiler and Xcode Instruments help you identify bottlenecks before users do.
                  </p>

                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">4. Usability Testing</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Mobile UX is unforgiving. Test touch target sizes (minimum 44x44px), text readability, navigation
                    intuitiveness, and accessibility features like VoiceOver and TalkBack.
                  </p>

                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">5. Security Testing</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Check for insecure data storage, unencrypted API calls, certificate pinning, and proper session management.
                    Mobile apps often cache sensitive data locally - verify it's encrypted.
                  </p>

                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">6. Interrupt Testing</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    What happens when a phone call comes in mid-transaction? Or when the user switches apps and comes back?
                    Test all interruption scenarios: calls, notifications, low battery warnings, and connectivity drops.
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    🛠️ Essential Mobile Testing Tools
                  </h2>
                  <div className="grid gap-4 mb-4">
                    {[
                      { name: "Appium", desc: "Open-source cross-platform automation framework. Supports Android and iOS with a single API. Works with Java, Python, JavaScript, and more." },
                      { name: "BrowserStack / Sauce Labs", desc: "Cloud-based device farms with thousands of real devices. Run tests in parallel across different OS versions and screen sizes without maintaining a physical lab." },
                      { name: "Maestro", desc: "Modern mobile UI testing framework with simple YAML-based test definitions. Fast setup, great DX, and built-in flow recording." },
                      { name: "XCUITest / Espresso", desc: "Native testing frameworks for iOS and Android respectively. Fastest execution and deepest platform integration for platform-specific testing." },
                      { name: "Charles Proxy / Proxyman", desc: "HTTP debugging proxies for inspecting API calls, simulating slow networks, and testing error responses on mobile devices." },
                    ].map(tool => (
                      <div key={tool.name} className="bg-muted/50 border-2 border-foreground/10 rounded-xl p-4">
                        <h4 className="font-heading font-bold text-foreground mb-1">{tool.name}</h4>
                        <p className="text-sm text-muted-foreground">{tool.desc}</p>
                      </div>
                    ))}
                  </div>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    📋 Real Devices vs. Emulators: Which to Use?
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    This is one of the most common questions in mobile QA. The answer: use both, strategically.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2 mb-4">
                    <div className="bg-foreground/5 border-2 border-foreground/10 rounded-xl p-5">
                      <h4 className="font-heading font-bold text-foreground mb-2">✅ Emulators/Simulators</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Fast to set up, free to use</li>
                        <li>• Great for early development testing</li>
                        <li>• Easy to automate in CI/CD</li>
                        <li>• Limited: no camera, GPS, or real battery behavior</li>
                      </ul>
                    </div>
                    <div className="bg-foreground/5 border-2 border-foreground/10 rounded-xl p-5">
                      <h4 className="font-heading font-bold text-foreground mb-2">✅ Real Devices</h4>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li>• Accurate touch, performance, and hardware testing</li>
                        <li>• Essential for final validation</li>
                        <li>• Cloud device farms scale this affordably</li>
                        <li>• Catches bugs emulators miss (rendering, memory)</li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-primary/10 border-2 border-primary/20 rounded-xl p-5 mb-4">
                    <p className="text-foreground font-semibold">
                      💡 Best practice: Use emulators for fast feedback during development. Run final regression suites on real devices (or cloud device farms) before release.
                    </p>
                  </div>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    ⚡ Appium Quick-Start Example
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Here's a minimal Appium test in JavaScript to get you started with Android automation:
                  </p>
                  <div className="bg-foreground/5 border-2 border-foreground/10 rounded-xl p-5 mb-4 overflow-x-auto">
                    <pre className="text-sm text-muted-foreground">
{`const { remote } = require('webdriverio');

const capabilities = {
  platformName: 'Android',
  'appium:deviceName': 'Pixel_6_API_33',
  'appium:app': './app/build/outputs/apk/debug/app-debug.apk',
  'appium:automationName': 'UiAutomator2',
};

async function runTest() {
  const driver = await remote({
    hostname: 'localhost',
    port: 4723,
    capabilities,
  });

  // Wait for login screen
  const emailField = await driver.$('~email-input');
  await emailField.setValue('test@example.com');

  const passwordField = await driver.$('~password-input');
  await passwordField.setValue('SecurePass123');

  const loginBtn = await driver.$('~login-button');
  await loginBtn.click();

  // Verify dashboard loaded
  const dashboard = await driver.$('~dashboard-title');
  const text = await dashboard.getText();
  console.assert(text === 'Dashboard', 'Login failed');

  await driver.deleteSession();
}

runTest();`}
                    </pre>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    This example uses WebDriverIO with Appium. The <code className="bg-muted px-1.5 py-0.5 rounded text-sm">~</code> selector targets accessibility IDs - the most reliable locator strategy for mobile automation.
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    🔄 Mobile Testing in CI/CD
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Integrating mobile tests into your pipeline ensures every build is validated automatically. Here's a GitHub Actions example:
                  </p>
                  <div className="bg-foreground/5 border-2 border-foreground/10 rounded-xl p-5 mb-4 overflow-x-auto">
                    <pre className="text-sm text-muted-foreground">
{`name: Mobile Tests
on: [push, pull_request]

jobs:
  android-tests:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Set up JDK
        uses: actions/setup-java@v4
        with:
          java-version: '17'
          distribution: 'temurin'

      - name: Run Android Emulator Tests
        uses: reactivecircus/android-emulator-runner@v2
        with:
          api-level: 33
          target: google_apis
          arch: x86_64
          script: ./gradlew connectedAndroidTest

      - name: Run Appium Tests on BrowserStack
        env:
          BROWSERSTACK_USERNAME: \${{ secrets.BS_USER }}
          BROWSERSTACK_ACCESS_KEY: \${{ secrets.BS_KEY }}
        run: |
          npx wdio run wdio.browserstack.conf.js`}
                    </pre>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    Run unit and integration tests on emulators for speed, and use cloud device farms for full regression testing on real devices.
                  </p>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    📊 Mobile Testing Checklist
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Use this checklist before every mobile release:
                  </p>
                  <div className="bg-foreground/5 border-2 border-foreground/10 rounded-xl p-5 mb-4">
                    <ul className="space-y-3 text-muted-foreground">
                      {[
                        "Functional tests pass on both Android and iOS",
                        "Tested on at least 3 different screen sizes",
                        "Tested on the latest and previous OS versions",
                        "Network conditions tested (Wi-Fi, 4G, offline)",
                        "App backgrounding and foregrounding work correctly",
                        "Push notifications display and deep link properly",
                        "Permission dialogs handled gracefully",
                        "App launch time under 3 seconds",
                        "No memory leaks detected in profiling",
                        "Accessibility tested with VoiceOver/TalkBack",
                        "Dark mode and dynamic type sizes verified",
                        "Localization tested for all supported languages",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-primary font-bold mt-0.5">✓</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    🚀 Common Mistakes to Avoid
                  </h2>
                  <ul className="space-y-3 text-muted-foreground mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">❌</span>
                      <span><strong>Testing only on emulators:</strong> Emulators miss real-world issues like touch latency, GPU rendering bugs, and actual network behavior.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">❌</span>
                      <span><strong>Ignoring older devices:</strong> A huge percentage of users still run Android 12 or iPhone SE. Don't test only on flagship devices.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">❌</span>
                      <span><strong>Skipping interrupt testing:</strong> Incoming calls, low battery, and app switching are real scenarios users face constantly.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">❌</span>
                      <span><strong>Not testing offline mode:</strong> Users lose connectivity in elevators, tunnels, and rural areas. Your app should handle it gracefully.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-destructive font-bold mt-0.5">❌</span>
                      <span><strong>Hardcoding test waits:</strong> Using <code className="bg-muted px-1.5 py-0.5 rounded text-sm">sleep(5000)</code> instead of proper waits leads to flaky tests. Always use explicit waits.</span>
                    </li>
                  </ul>
                </section>
              </ScrollReveal>

              <ScrollReveal>
                <section className="mb-10">
                  <div className="bg-card border-2 border-foreground/15 rounded-2xl p-6 md:p-8">
                    <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                      🎯 Conclusion
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Mobile testing is complex but essential. With the right combination of tools, real devices, and automation,
                      you can build confidence that your app works reliably across the fragmented mobile landscape. Start with a
                      solid manual testing foundation, layer in automation with Appium or Maestro, and use cloud device farms
                      to scale your coverage.
                    </p>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      The key takeaway: don't treat mobile as an afterthought. Build mobile testing into your workflow from day one.
                    </p>
                    <div className="flex flex-wrap gap-3">
                      <Button asChild>
                        <Link to="/blog/playwright-automation-testing-example">
                          Read: Playwright Automation Guide
                        </Link>
                      </Button>
                      <Button asChild variant="outline">
                        <Link to="/blog/manual-testing-checklist-web-apps">
                          Read: Manual Testing Checklist
                        </Link>
                      </Button>
                    </div>
                  </div>
                </section>
              </ScrollReveal>
            </div>
          </div>
        </article>

        <RelatedPosts currentSlug="mobile-app-testing-guide" />
        <Footer />
      </main>
    </>
  );
};

export default MobileAppTestingGuide;
