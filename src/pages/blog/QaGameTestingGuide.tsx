import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";

const QaGameTestingGuide = () => {
  const postTitle = "QA Game Testing - What I Learned Testing 3D Experiences Across Platforms";
  const postDescription = "A personal take on QA game testing - from testing 3D showrooms, museums, and old-timer racing for Roarington to Unity, Unreal, and cross-platform challenges.";
  const postSlug = "qa-game-testing-guide";
  const postDate = "March 26, 2026";
  const postDateISO = "2026-03-26";

  const platforms = [
    {
      emoji: "🖥️",
      name: "PC (Steam, Epic)",
      challenges: "Hardware diversity, driver compatibility, resolution scaling, mod support testing",
      tools: "Steam Playtest, GPU profiling tools, crash dump analyzers"
    },
    {
      emoji: "🎮",
      name: "Console (PlayStation, Xbox, Switch)",
      challenges: "Platform-specific certification requirements, controller input mapping, performance targets (30/60 FPS)",
      tools: "DevKits, platform-specific SDKs, TRC/XR checklists"
    },
    {
      emoji: "📱",
      name: "Mobile (iOS, Android)",
      challenges: "Device fragmentation, touch controls, battery drain, thermal throttling, network conditions",
      tools: "Firebase Test Lab, Xcode Instruments, Android Profiler"
    }
  ];

  const testingTypes = [
    { emoji: "🔧", type: "Functional Testing", desc: "Does the game do what it's supposed to? Quest triggers, UI buttons, save/load systems." },
    { emoji: "🔁", type: "Regression Testing", desc: "Did the latest patch break something that was working before? Critical after every build." },
    { emoji: "⚡", type: "Performance Testing", desc: "Frame rate drops, memory leaks, loading times - especially during heavy scenes or multiplayer." },
    { emoji: "🌍", type: "Compatibility Testing", desc: "Does it run on different hardware, OS versions, screen sizes, and controllers?" },
    { emoji: "🗣️", type: "Localization Testing", desc: "Text overflow in German, broken characters in Japanese, cultural sensitivity checks." },
    { emoji: "🎯", type: "Compliance/Cert Testing", desc: "Meeting Sony TRC, Microsoft XR, Nintendo Lotcheck requirements before release." }
  ];

  return (
    <>
      <Helmet>
        <title>{postTitle} | Semir Kahvedžić</title>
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
            "author": {
              "@type": "Person",
              "name": "Semir Kahvedžić",
              "jobTitle": "QA Engineer",
              "url": "https://portfoliosemir.com"
            },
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
              { "@type": "ListItem", "position": 3, "name": postTitle }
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
                <Badge variant="secondary">Game Testing</Badge>
                <Badge variant="secondary">QA Engineering</Badge>
                <Badge variant="secondary">Cross-Platform</Badge>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">
                🎮 QA Game Testing - <span className="gradient-text">What I Learned</span>
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <User className="w-4 h-4" />
                  <Link to="/#about" className="hover:text-primary transition-colors">Semir Kahvedžić</Link>
                </span>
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

        {/* Article Content */}
        <section className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <article className="max-w-4xl mx-auto prose-custom">

              <ScrollReveal>
                <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8 mb-8">
                  <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                    Most of my 3D and game testing experience comes from working with <strong className="text-foreground">Roarington</strong> - a platform where I test interactive 3D showrooms, virtual museum experiences, and old-timer racing simulations. It's a completely different world from web app QA, but the core discipline stays the same.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                    Testing a virtual showroom where users explore classic cars in 3D, or a museum walkthrough with interactive exhibits, requires you to think about camera behavior, lighting accuracy, physics interactions, asset loading, and performance across devices - things you never worry about when testing a checkout flow.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    This post covers what I've learned from testing these 3D experiences, how different platforms create unique challenges, and why game/3D testing is more than just "playing around."
                  </p>
                </div>
              </ScrollReveal>

              {/* Section 1: How Game Testing Differs */}
              <ScrollReveal>
                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                  1. How Game Testing Differs from Traditional QA
                </h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  In web and app QA, you're testing predictable user flows - login, checkout, form submissions. Games are different. Player behavior is inherently unpredictable. You need to account for:
                </p>
                <ul className="space-y-2 mb-8">
                  {[
                    "Non-linear exploration - players go where they shouldn't",
                    "Physics and collision edge cases that create unexpected interactions",
                    "Real-time systems where frame-by-frame timing matters",
                    "Multiplayer synchronization across different network conditions",
                    "Massive state combinations (inventory, quests, character builds)"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">▸</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  The mindset shift is important: in traditional QA, you verify requirements. In game QA, you also need to <strong className="text-foreground">feel</strong> whether something is right - a jump that's technically functional can still feel terrible to a player.
                </p>
              </ScrollReveal>

              {/* Section 2: Types of Game Testing */}
              <ScrollReveal>
                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                  2. Types of Game Testing
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  Game QA isn't just one thing. Here are the main testing types you'll encounter:
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {testingTypes.map((item, i) => (
                    <div key={i} className="bg-card border-2 border-foreground/10 rounded-xl p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xl">{item.emoji}</span>
                        <h3 className="font-heading font-bold text-foreground">{item.type}</h3>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Section 3: Game Engines */}
              <ScrollReveal>
                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                  3. Game Engines and What They Mean for QA
                </h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Understanding the game engine your team uses changes how you approach testing. The two biggest players are Unity and Unreal Engine, and they each have quirks a QA engineer should know about.
                </p>

                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-4">
                  <h3 className="font-heading font-bold text-foreground mb-2">🟢 Unity</h3>
                  <p className="text-muted-foreground mb-3 text-sm leading-relaxed">
                    Unity is dominant in mobile and indie games. It uses C# scripting, and many bugs stem from incorrect MonoBehaviour lifecycle usage, null reference exceptions, and memory leaks from unmanaged assets.
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>▸ Unity Profiler for performance analysis (CPU, GPU, memory)</li>
                    <li>▸ Unity Test Framework for automated unit and integration tests</li>
                    <li>▸ Common issues: scene loading race conditions, asset bundle corruption</li>
                  </ul>
                </div>

                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-8">
                  <h3 className="font-heading font-bold text-foreground mb-2">🔵 Unreal Engine</h3>
                  <p className="text-muted-foreground mb-3 text-sm leading-relaxed">
                    Unreal is the go-to for AAA titles. It uses C++ and Blueprints (visual scripting). Bugs here tend to be more complex - memory corruption, shader compilation issues, and platform-specific rendering problems.
                  </p>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>▸ Unreal Insights for real-time performance tracing</li>
                    <li>▸ Gauntlet automation framework for automated gameplay testing</li>
                    <li>▸ Common issues: Blueprint spaghetti logic, LOD pop-in, physics desync</li>
                  </ul>
                </div>
              </ScrollReveal>

              {/* Section 4: Platform Differences */}
              <ScrollReveal>
                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                  4. Platform-Specific Challenges
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  One of the biggest differences between web QA and game QA is platform diversity. A game might ship on PC, PlayStation, Xbox, Switch, iOS, and Android - each with its own certification requirements and technical constraints.
                </p>
                <div className="space-y-4 mb-8">
                  {platforms.map((platform, i) => (
                    <div key={i} className="bg-card border-2 border-foreground/10 rounded-xl p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-2xl">{platform.emoji}</span>
                        <h3 className="font-heading font-bold text-foreground text-lg">{platform.name}</h3>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">Challenges:</strong> {platform.challenges}
                        </p>
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">Tools:</strong> {platform.tools}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Section 5: Digital Twins & Animation Testing */}
              <ScrollReveal>
                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                  5. Digital Twins and Animation Testing
                </h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  One of the most interesting areas I've worked on is testing <strong className="text-foreground">digital twins</strong> - virtual replicas of real-world objects like cars, showroom spaces, and museum exhibits. At Roarington, this means every 3D model needs to behave exactly like its real counterpart, and every animation needs to feel natural.
                </p>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  This is where QA gets really specific. You're not just checking if something "works" - you're verifying that a door opens at the right angle, wipers move at the correct speed, and wheels rotate proportionally to the car's velocity. Small details matter because users notice when something feels off.
                </p>

                <h3 className="text-xl font-heading font-bold mb-3 text-foreground">What I Test in Digital Twin Animations</h3>
                <div className="grid sm:grid-cols-2 gap-4 mb-6">
                  {[
                    { emoji: "🚪", name: "Door animations", details: "Opening angle, speed, pivot point accuracy, collision with nearby objects" },
                    { emoji: "🌧️", name: "Wipers", details: "Sweep arc, speed modes (intermittent, normal, fast), sync between left and right" },
                    { emoji: "🛞", name: "Wheel rotation", details: "Rotation speed matching vehicle velocity, steering angle response, suspension travel" },
                    { emoji: "💡", name: "Lights & indicators", details: "Headlights, brake lights, turn signals - correct timing, color, and reflection behavior" },
                    { emoji: "🪞", name: "Mirrors & reflections", details: "Real-time reflections accuracy, environment mapping, distortion at angles" },
                    { emoji: "🎨", name: "Material fidelity", details: "Paint finish, chrome reflections, leather textures - matching real-world references" }
                  ].map((item, i) => (
                    <div key={i} className="bg-card border-2 border-foreground/10 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-lg">{item.emoji}</span>
                        <h4 className="font-heading font-bold text-foreground text-sm">{item.name}</h4>
                      </div>
                      <p className="text-xs text-muted-foreground">{item.details}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-primary/5 border-2 border-primary/20 rounded-xl p-5 mb-8">
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Pro tip:</strong> When testing digital twin animations, always compare against reference videos or real-world footage. A door that opens too fast or a wheel that spins at the wrong rate breaks immersion instantly - even if the code technically works without errors.
                  </p>
                </div>
              </ScrollReveal>

              {/* Section 6: Bug Reporting in Games */}
              <ScrollReveal>
                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                  6. Bug Reporting in Games - What's Different
                </h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Bug reports in game QA need more context than typical web bugs. A good game bug report includes:
                </p>
                <div className="bg-card border-2 border-foreground/10 rounded-xl p-6 mb-4">
                  <ul className="space-y-2 text-muted-foreground">
                    {[
                      "Exact in-game location (coordinates, level, checkpoint)",
                      "Player state (health, inventory, quest progress)",
                      "Steps to reproduce with save file attached when possible",
                      "Video capture showing the issue (most teams require this)",
                      "Platform, build number, and hardware specs",
                      "Severity classification (blocker, crash, visual, polish)"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary mt-1">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  Tools like JIRA and TestRail are still standard, but many game studios also use specialized tools like Hansoft, Helix ALM, or even custom internal trackers built around their pipeline.
                </p>
              </ScrollReveal>

              {/* Section 7: Skills Transfer */}
              <ScrollReveal>
                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                  7. How Traditional QA Skills Transfer to Game Testing
                </h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  If you come from web or enterprise QA like I did, you already have a strong foundation. Here's what translates directly:
                </p>
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  {[
                    { skill: "Test planning", transfer: "Same structured approach - test plans, test cases, coverage matrices" },
                    { skill: "Bug reporting", transfer: "Core skill - just add game-specific context like coordinates and save files" },
                    { skill: "Automation", transfer: "Playwright/Selenium concepts apply to UI automation in game engines" },
                    { skill: "API testing", transfer: "Multiplayer games rely heavily on backend APIs and real-time communication" },
                    { skill: "Performance testing", transfer: "k6/JMeter thinking applies to server load, FPS profiling is the new frontier" },
                    { skill: "CI/CD integration", transfer: "Build verification testing, smoke tests on new builds - same workflow" }
                  ].map((item, i) => (
                    <div key={i} className="bg-card border-2 border-foreground/10 rounded-xl p-4">
                      <h4 className="font-heading font-bold text-foreground text-sm mb-1">{item.skill}</h4>
                      <p className="text-xs text-muted-foreground">{item.transfer}</p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Section 7: My Takeaway */}
              <ScrollReveal>
                <h2 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-foreground">
                  7. My Takeaway
                </h2>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  Working on Roarington's 3D showrooms, museum experiences, and old-timer racing simulations pushed me to think differently about quality. Testing a virtual car showroom isn't just about "does the button work" - it's about whether the lighting feels realistic, the camera movement is smooth, the 3D models load without pop-in, and the experience feels immersive across different devices.
                </p>
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  The technical complexity of testing across multiple platforms, engines, and hardware configurations adds layers that traditional web QA doesn't cover. But the structured thinking, bug reporting discipline, and automation mindset I built in traditional QA made the transition smoother than expected.
                </p>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                  If you're a QA engineer looking to expand your horizons, 3D and game testing is worth exploring. The industry needs people who bring structured testing discipline to a field that's often driven by ad-hoc playtesting. Your existing skills are more valuable than you think.
                </p>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal>
                <div className="bg-primary/5 border-2 border-primary/20 rounded-2xl p-6 md:p-8 text-center">
                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">
                    Want to learn more about QA?
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Check out my other guides on automation, performance testing, and building a QA career.
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center">
                    <Button asChild>
                      <Link to="/#about">About Me</Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link to="/blog/qa-engineer-career-path-salary-guide-2026">QA Career Guide</Link>
                    </Button>
                  </div>
                </div>
              </ScrollReveal>

            </article>
          </div>
        </section>

        <RelatedPosts currentSlug={postSlug} />
        <Footer />
      </main>
    </>
  );
};

export default QaGameTestingGuide;
