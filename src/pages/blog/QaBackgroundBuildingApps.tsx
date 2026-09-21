import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Calendar, Clock, User, Server, Monitor, Bug, ShieldCheck, FileText, RefreshCw, Timer, Ban, Loader, Inbox, WifiOff, MousePointerClick } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";
import heroImage from "@/assets/qa-background-build-applications.webp";

const QaBackgroundBuildingApps = () => {
  const postTitle = "How My QA Background Helps Me Build Applications From Scratch";
  const shortTitle = "How My QA Background Helps Me Build Apps";
  const postDescription = "Moving from QA into development: how years of breaking other people's code turned into an advantage when building backend and frontend applications from the first line.";
  const postSlug = "how-qa-background-helps-build-applications-from-scratch";
  const postDate = "September 21, 2026";
  const postDateISO = "2026-09-21";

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
                {["QA to Developer", "Software Development", "Career Growth"].map(tag => (
                  <Badge key={tag} variant="secondary" className="text-xs">{tag}</Badge>
                ))}
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold mb-6 text-foreground">
                How My QA Background Helps Me <span className="gradient-text">Build Applications From Scratch</span>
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

              <ScrollReveal>
                <div className="mb-12 rounded-2xl overflow-hidden border-2 border-foreground/10">
                  <img
                    src={heroImage}
                    alt="Illustration of a QA magnifier finding a bug on the left and a shield with code brackets on the right, connected by an arrow"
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
                    "When you spend years breaking other people's code, you learn exactly where it breaks."
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                    For the past few months, I've been building applications from the first line of code - both backend and frontend.
                  </p>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    The thing I expected to slow me down most, not coming from a traditional development background, turned out to be one of my biggest advantages.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🛠️ On the Backend: The First Question Is Never "How Do I Make This Work?"
                  </h2>
                  <div className="bg-card border-2 border-primary/20 rounded-2xl p-6 md:p-8">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      It's <strong className="text-foreground">"What happens with an empty string, a null value, a duplicate request, or a timeout?"</strong> Those four cases alone account for a scary share of the bugs I've filed over the years, so they're the first thing I design for.
                    </p>
                    <div className="grid sm:grid-cols-2 gap-4 mb-6">
                      {[
                        { icon: FileText, title: "Empty string", desc: "Whitespace-only input, a field the client forgot to send, an optional value that arrives as \"\". Trim, validate, reject early." },
                        { icon: Ban, title: "Null value", desc: "Nullable columns, missing JSON keys, undefined from a third-party API. Every boundary gets an explicit null check." },
                        { icon: RefreshCw, title: "Duplicate request", desc: "Double-clicks, retries, webhooks firing twice. Idempotency keys and unique constraints instead of hoping it won't happen." },
                        { icon: Timer, title: "Timeout", desc: "Slow downstream services, dropped connections. Set timeouts, fail loudly, and never leave a request hanging forever." }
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
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Validation and error handling aren't things I bolt on later, because I've filed too many bugs that started exactly there.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      And I write logs the way I'd want to read them at 2 AM: what happened, for whom, with which input, and what the system decided to do about it.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🖥️ On the Frontend: The Happy Path Is the Least Interesting Part
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      The happy path is the version of the app that shows up in the demo. Real users live everywhere else. These are the scenarios I think about early, because I know that's exactly where a tester will look:
                    </p>
                    <div className="space-y-4 mb-6">
                      {[
                        { icon: Loader, title: "Loading states", desc: "What does the user see for the 800 ms before data arrives? A skeleton, a spinner, or a layout that jumps around?" },
                        { icon: Inbox, title: "Empty states", desc: "A brand new account with zero items shouldn't look like something is broken. It should tell the user what to do next." },
                        { icon: ShieldCheck, title: "Failed API responses", desc: "A 500 from the backend needs a readable message and a way to retry, not a blank screen or a frozen button." },
                        { icon: WifiOff, title: "Slow connections", desc: "On a throttled 3G connection, does the UI still make sense, or do half-loaded components collide?" },
                        { icon: MousePointerClick, title: "A user clicking the same button three times", desc: "Disable on submit, debounce, or make the action idempotent. Otherwise you ship three orders instead of one." }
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
                    <p className="text-muted-foreground leading-relaxed">
                      None of this is exotic. It's the standard checklist a QA engineer runs through on any feature. The difference is that I'm now running it while writing the component, not two weeks later in a bug report.
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🧠 The Biggest Shift Is in Mindset
                  </h2>
                  <div className="bg-card border-2 border-foreground/10 rounded-2xl p-6 md:p-8">
                    <p className="text-xl md:text-2xl font-heading font-bold text-foreground mb-6 text-center">
                      I don't trust my own code until I've tried to break it myself.
                    </p>
                    <div className="grid md:grid-cols-2 gap-4 mb-6">
                      {[
                        { icon: Bug, skill: "Test before the PR", desc: "Not just because it's part of the process, but because I know what a bug costs once it gets past me: a ticket, a triage call, a context switch for two people, and a fix that lands a sprint later." },
                        { icon: Server, skill: "Assume the input is hostile", desc: "Every request, every form field, every response from an external service is treated as something that will eventually be malformed." },
                        { icon: Monitor, skill: "Build for the reviewer", desc: "I write the feature knowing a tester will open DevTools, throttle the network, and hammer the submit button. So I do it first." },
                        { icon: ShieldCheck, skill: "Design for failure", desc: "Things will fail. The question is whether they fail loudly, with a clear log and a clean user message, or silently and expensively." }
                      ].map((item, i) => (
                        <div key={i} className="p-4 rounded-xl bg-muted/50">
                          <div className="flex items-center gap-2 mb-2">
                            <item.icon className="w-5 h-5 text-primary" />
                            <h3 className="text-foreground font-heading font-bold">{item.skill}</h3>
                          </div>
                          <p className="text-sm text-muted-foreground">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      QA didn't just teach me how to find defects. <strong className="text-foreground">It taught me how to build things that are harder to break.</strong>
                    </p>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="mb-12">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold mb-6 text-foreground">
                    🚀 Thinking About Moving From QA Into Development?
                  </h2>
                  <div className="bg-card border-2 border-secondary/20 rounded-2xl p-6 md:p-8">
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      Your experience isn't baggage. You already know what production failures look like, what a bad error message costs a support team, and which edge cases every developer forgets. Most people learn that after years of shipping bugs. You're starting with it.
                    </p>
                    <ul className="space-y-3 text-muted-foreground leading-relaxed list-disc list-inside">
                      <li><strong className="text-foreground">Keep your checklist.</strong> The same manual testing checklist you used to review features works as a design checklist when you build them.</li>
                      <li><strong className="text-foreground">Automate what you used to click through.</strong> If you wrote Playwright or k6 tests as a QA engineer, you already know how to write tests for your own code.</li>
                      <li><strong className="text-foreground">Read logs like a tester.</strong> If you can't reproduce a bug from a log line, the log line is the bug.</li>
                    </ul>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal>
                <div className="bg-primary/5 border-2 border-primary/20 rounded-2xl p-6 md:p-8 text-center">
                  <h2 className="text-2xl font-heading font-bold mb-4 text-foreground">
                    It's a Head Start
                  </h2>
                  <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                    If you're a QA engineer wondering whether you can build applications from scratch, the answer is yes. You'll just do it with the edge cases already in your head.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4">
                    <Button asChild>
                      <Link to="/#contact">Work With Me</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link to="/blog/manual-testing-checklist-web-apps">Manual Testing Checklist →</Link>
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

export default QaBackgroundBuildingApps;
