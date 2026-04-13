import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Calendar, Clock, User, Brain, Bot, Lightbulb, MessageSquare, Target, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";
import humanSkillsImage from "@/assets/human-skills-tech-skills.webp";

const HumanSkillsTechPost = () => {
  const postTitle = "Human Skills Are the New Tech Skills in 2026";
  const postDescription = "Why critical thinking, communication, and empathy matter more than coding in the age of AI. The real advantage in tech is no longer how well you code - it's how well you think.";
  const postSlug = "human-skills-are-the-new-tech-skills";
  const postDate = "April 13, 2026";
  const postDateISO = "2026-04-13";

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
                {["Human Skills", "AI & Future", "Career Growth", "Tech Industry"].map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                ))}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">
                Human Skills Are the <span className="gradient-text">New Tech Skills</span>
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><User className="w-4 h-4" /><Link to="/#about" className="hover:text-primary transition-colors">Semir Kahvedžić</Link></span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{postDate}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />6 min read</span>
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
                    src={humanSkillsImage}
                    alt="Human skills vs tech skills - critical thinking, empathy, and communication meet coding, algorithms, and automation"
                    className="w-full h-auto"
                    loading="eager"
                  />
                </div>
              </ScrollReveal>

              {/* Intro */}
              <ScrollReveal>
                <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8 mb-12">
                  <p className="text-xl md:text-2xl font-heading font-bold text-foreground mb-4">
                    Most people think the future of tech belongs to AI.
                  </p>
                  <p className="text-xl md:text-2xl font-heading font-bold text-primary">
                    I think they're wrong.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                    Because in 2026, the real advantage is not how well you code. It's how well you <strong className="text-foreground">think</strong>.
                  </p>
                </div>
              </ScrollReveal>

              {/* What AI Can Do */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🤖 What AI Can Already Do
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      Let's be honest - AI has gotten incredibly good. It can handle tasks that used to take hours in minutes:
                    </p>
                    <div className="space-y-3">
                      {[
                        { icon: Bot, text: "AI can write code - sometimes faster than most developers" },
                        { icon: Bot, text: "AI can generate tests - unit, integration, even e2e scenarios" },
                        { icon: Bot, text: "AI can even debug faster than most juniors" }
                      ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/50">
                          <item.icon className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-foreground font-medium">{item.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* What AI Can't Do */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🧠 But AI Can't...
                  </h2>
                  <div className="bg-card border-2 border-primary/20 rounded-2xl p-6 md:p-8">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      Here's where the gap becomes obvious. No matter how advanced the model, AI still struggles with the things that make us uniquely human:
                    </p>
                    <div className="space-y-4">
                      {[
                        { icon: Brain, title: "Handle messy real-world problems", desc: "Real projects are chaotic. Ambiguous requirements, shifting priorities, legacy systems with no documentation. AI needs clean inputs - humans thrive in the mess." },
                        { icon: MessageSquare, title: "Communicate clearly with clients", desc: "Translating technical jargon into business language, reading the room during a call, knowing when to push back - these are deeply human skills." },
                        { icon: Target, title: "Make smart decisions under pressure", desc: "When production is down at 2 AM, you need judgment, not just pattern matching. Experience and intuition can't be trained into a model." },
                        { icon: Lightbulb, title: "Understand why something should be built", desc: "AI can build what you ask. But knowing whether it should be built in the first place - that requires vision, empathy, and business understanding." }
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
                    <p className="text-foreground font-heading font-bold mt-6 text-lg">
                      That's where humans still win.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* The Shift */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🔄 The Shift I've Noticed in My Own Work
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      And honestly, I've started noticing this shift in my own work. The more tools improve, the more valuable human skills become. Not just in theory, but in daily work:
                    </p>
                    <div className="space-y-3">
                      {[
                        "Explaining complex things simply",
                        "Asking the right questions",
                        "Seeing what others miss"
                      ].map((skill, i) => (
                        <div key={i} className="flex items-center gap-3">
                          <TrendingUp className="w-5 h-5 text-primary flex-shrink-0" />
                          <span className="text-foreground font-medium text-lg">{skill}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-muted-foreground mt-6 leading-relaxed">
                      Tech is no longer just about building. It's about <strong className="text-foreground">understanding</strong>.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* The Warning */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    ⚠️ The Hard Truth
                  </h2>
                  <div className="bg-destructive/5 border-2 border-destructive/20 rounded-2xl p-6 md:p-8">
                    <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                      If you're only focusing on hard skills, you might be preparing for a world that no longer exists.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      The developers who will stand out in 2026 are not the ones who know the most tools. They're the ones who <strong className="text-foreground">think better than everyone else</strong>.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              {/* What To Focus On */}
              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🎯 Skills That Will Set You Apart
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <div className="grid md:grid-cols-2 gap-4">
                      {[
                        { skill: "Critical Thinking", desc: "Analyze problems from multiple angles before jumping to solutions" },
                        { skill: "Clear Communication", desc: "Explain technical concepts to non-technical stakeholders" },
                        { skill: "Empathy", desc: "Understand user pain points and team dynamics" },
                        { skill: "Adaptability", desc: "Learn new tools fast while keeping core principles strong" },
                        { skill: "Decision Making", desc: "Choose the right approach when there's no clear answer" },
                        { skill: "Creative Problem Solving", desc: "Find solutions that AI wouldn't think of" }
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

              {/* CTA */}
              <ScrollReveal>
                <div className="bg-primary/5 border-2 border-primary/20 rounded-2xl p-6 md:p-8 text-center">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    The Future Belongs to Thinkers
                  </h2>
                  <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                    AI is a powerful tool, but it's still just that - a tool. The people who wield it best are the ones with strong human skills. Invest in how you think, not just what you build.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <Button asChild>
                      <Link to="/#about">About Me</Link>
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

export default HumanSkillsTechPost;
