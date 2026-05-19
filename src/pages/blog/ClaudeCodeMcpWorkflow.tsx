import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Calendar, Clock, User, Plug, MessageSquare, Ticket, Workflow, Zap, ShieldCheck, Brain, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";
import heroImage from "@/assets/claude-code-mcp-jira-slack.jpg";

const ClaudeCodeMcpWorkflow = () => {
  const postTitle = "Claude Code + Jira + Slack MCP: How It Works and Why It Matters";
  const shortTitle = "Claude Code + Jira + Slack MCP Workflow";
  const postDescription = "How Claude Code connects to Jira and Slack via MCP connectors, what each integration unlocks, and why it transforms a developer and QA workflow.";
  const postSlug = "claude-code-jira-slack-mcp-workflow";
  const postDate = "May 19, 2026";
  const postDateISO = "2026-05-19";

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
                {["Claude Code", "MCP Connectors", "Developer Workflow"].map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                ))}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">
                Claude Code + Jira + Slack <span className="gradient-text">MCP Workflow</span>
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><User className="w-4 h-4" /><Link to="/#about" className="hover:text-primary transition-colors">Semir Kahvedžić</Link></span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{postDate}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />9 min read</span>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Article */}
        <article className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-4xl mx-auto prose-custom">

              <ScrollReveal>
                <div className="mb-12 rounded-2xl overflow-hidden border-2 border-foreground/10">
                  <img
                    src={heroImage}
                    alt="Illustration of Claude Code connected to Jira and Slack through MCP connectors"
                    className="w-full h-auto"
                    width={1536}
                    height={896}
                    loading="eager"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8 mb-12">
                  <p className="text-xl md:text-2xl font-heading font-bold text-foreground mb-4">
                    "Stop tab-switching. Start shipping."
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    When Claude Code can read your Jira tickets and post to Slack on your behalf, your IDE stops being a code editor and starts being a delivery cockpit. MCP connectors are the cables that make that possible - and once you wire them up, going back feels prehistoric.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🔌 What Is MCP, Really?
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      <strong className="text-foreground">MCP</strong> stands for <strong className="text-foreground">Model Context Protocol</strong>. Think of it as USB for AI assistants: a standard way for tools like Claude Code to talk to external services - Jira, Slack, GitHub, your database, your file system - without bespoke integrations for each one.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      The AI doesn't just "know" things; it gets <strong className="text-foreground">live, scoped access</strong> to the real systems your team works in. That's the leap.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🎫 The Jira MCP Connector
                  </h2>
                  <div className="bg-card border-2 border-primary/20 rounded-2xl p-6 md:p-8">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      Once Jira is connected, Claude Code can read, create, and update tickets the same way you do - except it never forgets to fill in a field.
                    </p>
                    <div className="space-y-4">
                      {[
                        { icon: Ticket, title: "Read the ticket as context", desc: "\"Implement PROJ-482\" - Claude pulls the description, acceptance criteria, comments and linked issues, then writes code against the real requirement instead of a hallucinated one." },
                        { icon: Workflow, title: "Update status as you work", desc: "Move tickets to In Progress when you start, In Review when the PR opens, Done when it merges. No more end-of-day status hygiene." },
                        { icon: Sparkles, title: "Create sub-tasks from code", desc: "Found a TODO or a flaky test while implementing? Claude files a follow-up ticket with the right labels and assignee in one prompt." },
                        { icon: Brain, title: "Summarize sprint state", desc: "\"What's blocked in this sprint?\" returns a real answer pulled from Jira, not a guess." }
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

              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    💬 The Slack MCP Connector
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      Slack is where decisions actually happen. When Claude Code can reach in, half of your "wait, what did we decide?" problems disappear.
                    </p>
                    <div className="space-y-4">
                      {[
                        { icon: MessageSquare, title: "Pull context from threads", desc: "\"What did the team decide about the auth refactor?\" Claude searches the relevant channel and gives you the actual conversation, not a guess." },
                        { icon: Zap, title: "Post deploy and PR updates", desc: "Ship a feature, drop a formatted message in #releases with the ticket link, commit hash and changelog - automatically." },
                        { icon: ShieldCheck, title: "Notify the right people", desc: "Mention the on-call engineer when a hotfix lands, ping the QA channel when a feature is ready for testing." },
                        { icon: Plug, title: "Close the loop with stakeholders", desc: "When a ticket moves to Done in Jira, drop the update in the product channel so PMs don't have to chase." }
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

              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🔄 What the Combined Workflow Looks Like
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      The magic isn't any single connector - it's the chain. A real loop in my day looks like this:
                    </p>
                    <ol className="space-y-3 list-decimal list-inside text-muted-foreground leading-relaxed">
                      <li><strong className="text-foreground">Prompt:</strong> "Pick up the top ticket assigned to me." Claude reads Jira, picks PROJ-482, moves it to In Progress.</li>
                      <li><strong className="text-foreground">Implement:</strong> It reads the acceptance criteria, writes the code, and runs the tests locally.</li>
                      <li><strong className="text-foreground">Document:</strong> It posts a summary of the change in the #engineering Slack channel with the ticket link.</li>
                      <li><strong className="text-foreground">Handoff:</strong> It tags the QA channel: "PROJ-482 ready on staging, here's what to test."</li>
                      <li><strong className="text-foreground">Close:</strong> When the PR merges, Jira moves to Done and a release note lands in #product.</li>
                    </ol>
                    <p className="text-muted-foreground leading-relaxed mt-6">
                      That's four tools and zero tab switches.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🎯 Why It Matters for QA
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <div className="grid md:grid-cols-2 gap-4">
                      {[
                        { skill: "Tests follow the ticket", desc: "Claude can read acceptance criteria from Jira and generate Playwright tests that actually map to requirements." },
                        { skill: "Bug reports write themselves", desc: "Reproduced a defect? One prompt files a Jira bug with steps, environment and a Slack notification to the dev owner." },
                        { skill: "Triage at AI speed", desc: "\"Summarize new bugs from the last 24h\" pulls Jira, groups by area, highlights regressions." },
                        { skill: "No more 'lost in Slack'", desc: "Decisions made in threads can be attached back to tickets so QA always has the latest spec." }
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

              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    ⚠️ A Few Honest Caveats
                  </h2>
                  <div className="bg-destructive/5 border-2 border-destructive/20 rounded-2xl p-6 md:p-8">
                    <ul className="space-y-3 text-muted-foreground leading-relaxed list-disc list-inside">
                      <li><strong className="text-foreground">Scope your tokens.</strong> Give the MCP connector the minimum permissions it needs. A read-only Jira token plus a single-channel Slack bot is plenty for most workflows.</li>
                      <li><strong className="text-foreground">Review every write action.</strong> Auto-posting to Slack or moving Jira tickets is powerful and easy to abuse. Keep a confirmation step for destructive operations.</li>
                      <li><strong className="text-foreground">Don't paste secrets into prompts.</strong> MCP gives you tools, not a free pass on security hygiene.</li>
                    </ul>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="bg-primary/5 border-2 border-primary/20 rounded-2xl p-6 md:p-8 text-center">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    Wire It Up Once - Save Hours Every Week
                  </h2>
                  <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                    Claude Code with Jira and Slack MCP connectors is the closest thing to a real engineering co-pilot I've used. Setup is a one-evening job. The payoff lasts every sprint after.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <Button asChild>
                      <Link to="/#contact">Work With Me</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link to="/blog/how-vibe-coding-affects-developers-and-qa">Vibe Coding & QA →</Link>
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

export default ClaudeCodeMcpWorkflow;
