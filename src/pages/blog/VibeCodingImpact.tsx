import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Calendar, Clock, User, Bot, Bug, Zap, AlertTriangle, ShieldCheck, Sparkles, Code2, Brain } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";
import vibeCodingImage from "@/assets/vibe-coding-developers-qa.webp";

const VibeCodingImpact = () => {
  const postTitle = "How Vibe Coding Affects Developers and Its Impact on QA";
  const shortTitle = "How Vibe Coding Affects Developers & QA";
  const postDescription = "How vibe coding is changing developer workflows and what AI-generated code means for QA teams, testing strategy, and quality.";
  const postSlug = "how-vibe-coding-affects-developers-and-qa";
  const postDate = "April 25, 2026";
  const postDateISO = "2026-04-25";

  return (
    <>
      <Helmet>
        <title>{shortTitle} | Semir K.</title>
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
                {["Vibe Coding", "AI & Developers", "QA Engineering"].map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                ))}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">
                How Vibe Coding Affects <span className="gradient-text">Developers and QA</span>
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><User className="w-4 h-4" /><Link to="/#about" className="hover:text-primary transition-colors">Semir Kahvedžić</Link></span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{postDate}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />8 min read</span>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Article */}
        <article className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-4xl mx-auto prose-custom">

              {/* Featured Image */}
              <ScrollReveal>
                <div className="mb-12 rounded-2xl overflow-hidden border-2 border-foreground/10">
                  <img
                    src={vibeCodingImage}
                    alt="Illustration of vibe coding - a developer building with AI assistants while QA bugs and warnings float around"
                    className="w-full h-auto"
                    width={1536}
                    height={896}
                    loading="eager"
                  />
                </div>
              </ScrollReveal>

              {/* Intro */}
              <ScrollReveal>
                <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8 mb-12">
                  <p className="text-xl md:text-2xl font-heading font-bold text-foreground mb-4">
                    "Just vibe with it - the AI will figure it out."
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    Vibe coding is the new way of shipping software: describe the feeling you want, let the AI generate the code, and refine on the fly. It's fast, fun, and slightly chaotic. And it's quietly reshaping what it means to be a developer - and a <strong className="text-foreground">QA engineer</strong>.
                  </p>
                </div>
              </ScrollReveal>

              {/* What is vibe coding */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🌊 What Is Vibe Coding?
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      Vibe coding is a workflow where the developer steers the intent and the AI writes most of the code. Instead of typing implementations line by line, you prompt, accept, tweak, and prompt again. The "spec" lives in the conversation, not in a Jira ticket.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      It's productive - sometimes magical. But it changes the contract between humans and code: <strong className="text-foreground">nobody fully reads what gets shipped</strong>.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Impact on developers */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    👨‍💻 Impact on Developers
                  </h2>
                  <div className="bg-card border-2 border-primary/20 rounded-2xl p-6 md:p-8">
                    <div className="space-y-4">
                      {[
                        { icon: Zap, title: "Speed goes up - dramatically", desc: "Prototypes that took a week now take an afternoon. Boilerplate disappears. Junior devs ship features they couldn't have shipped a year ago." },
                        { icon: Brain, title: "Deep understanding goes down", desc: "When the AI writes the auth flow, you don't necessarily understand it. The 'why' fades behind the 'it works'. Debugging becomes harder than building." },
                        { icon: Code2, title: "The skill shifts from writing to reviewing", desc: "Reading code, spotting bad patterns, and asking better questions matters more than typing fast. Taste replaces typing speed." },
                        { icon: AlertTriangle, title: "Technical debt compounds silently", desc: "Inconsistent patterns, duplicated logic, and 'almost-right' solutions pile up. The codebase looks fine until someone has to maintain it." },
                        { icon: Sparkles, title: "Creative confidence grows", desc: "Devs experiment more because the cost of trying is lower. Side projects explode. Innovation cycles get shorter." }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                            <item.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="text-foreground font-heading font-bold mb-1">{item.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Impact on QA */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🐛 The Impact on QA
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      For QA engineers, vibe coding is a double-edged sword. We finally have devs shipping at insane speed - but we're catching bugs that used to be impossible.
                    </p>
                    <div className="space-y-4">
                      {[
                        { icon: Bug, title: "More bugs, weirder bugs", desc: "AI-generated code often looks correct but breaks on edge cases the model never considered. Off-by-one logic, silent error swallowing, wrong API contracts." },
                        { icon: AlertTriangle, title: "Specs become fuzzy", desc: "When features grow out of conversations, requirements aren't written down. QA has to reverse-engineer the intent from the UI." },
                        { icon: ShieldCheck, title: "Security regressions sneak in", desc: "Hardcoded secrets, missing auth checks, exposed endpoints, and unsafe SQL show up more often. AI optimizes for 'works', not 'safe'." },
                        { icon: Bot, title: "Test coverage looks fake", desc: "AI-written tests frequently assert what the code does instead of what it should do. Green pipelines, broken behavior." },
                        { icon: Zap, title: "Release cadence explodes", desc: "QA cycles compress from days to hours. Manual regression doesn't scale - automation, exploratory testing, and risk-based testing become survival skills." }
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-4 p-4 rounded-xl bg-muted/50">
                          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                            <item.icon className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="text-foreground font-heading font-bold mb-1">{item.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* How QA should adapt */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🎯 How QA Should Adapt
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <div className="grid md:grid-cols-2 gap-4">
                      {[
                        { skill: "Own the spec", desc: "If devs don't write requirements, QA should. Acceptance criteria are the new contract." },
                        { skill: "Automate aggressively", desc: "Playwright, k6, contract tests - lock down behavior so AI changes can't drift it." },
                        { skill: "Read AI-written code", desc: "QA engineers who can review pull requests catch what tests miss." },
                        { skill: "Push security left", desc: "ZAP scans, dependency audits, and auth checks belong in every PR pipeline." },
                        { skill: "Test the prompts too", desc: "If a feature is AI-driven at runtime, the prompt is part of the product. Test it like code." },
                        { skill: "Stay deeply curious", desc: "Exploratory testing wins when specs are loose. Ask 'what if?' more than ever." }
                      ].map((item, i) => (
                        <div key={i} className="p-4 rounded-xl bg-muted/50">
                          <h3 className="text-foreground font-heading font-bold mb-1">{item.skill}</h3>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* The hard truth */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    ⚠️ The Hard Truth
                  </h2>
                  <div className="bg-destructive/5 border-2 border-destructive/20 rounded-2xl p-6 md:p-8">
                    <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                      Vibe coding without QA is a time bomb. The features ship, the demo looks great, the investors clap - and three weeks later, production is on fire.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      The teams that win in this era aren't the ones who generate the most code. They're the ones who <strong className="text-foreground">trust the code they ship</strong>.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal>
                <div className="bg-primary/5 border-2 border-primary/20 rounded-2xl p-6 md:p-8 text-center">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    Vibe Fast, Verify Faster
                  </h2>
                  <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                    AI is making developers faster than ever - but speed without quality is just bugs delivered sooner. If you're shipping with AI, invest in QA at the same pace.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <Button asChild>
                      <Link to="/#contact">Hire a QA Engineer</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link to="/blog/ai-testing-qa-engineer-guide-2026">AI in QA Testing →</Link>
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

export default VibeCodingImpact;
