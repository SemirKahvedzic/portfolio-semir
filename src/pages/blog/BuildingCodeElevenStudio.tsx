import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Clock, User, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ScrollReveal from "@/components/ScrollReveal";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RelatedPosts from "@/components/RelatedPosts";

const BuildingCodeElevenStudio = () => {
  const postTitle = "Building Code Eleven: A Creative Software Studio";
  const postDescription = "How we built Code Eleven Studio - a creative software company focused on premium digital products, full-stack development, and technical excellence.";
  const postSlug = "building-code-eleven-studio";
  const postDate = "March 20, 2026";
  const postDateISO = "2026-03-20";

  return (
    <>
      <Helmet>
        <title>{postTitle} - Semir Kahvedzic</title>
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
              "name": "Semir Kahvedzic",
              "jobTitle": "QA Engineer",
              "url": "https://portfoliosemir.com"
            },
            "publisher": {
              "@type": "Person",
              "name": "Semir Kahvedzic"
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
                <Badge variant="secondary">Software Studio</Badge>
                <Badge variant="secondary">Entrepreneurship</Badge>
                <Badge variant="secondary">Full-Stack</Badge>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-6 text-foreground leading-tight">
                {postTitle}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <User className="w-4 h-4" />
                  <Link to="/qa-engineer-sarajevo" className="hover:text-primary transition-colors font-medium">
                    Semir Kahvedzic
                  </Link>
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {postDate}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  9 min read
                </span>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Article Content */}
        <article className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto prose prose-lg dark:prose-invert">
              <ScrollReveal>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Building a software studio from scratch is one of the most rewarding challenges a developer can take on. Code Eleven was born from a simple idea - create premium digital products that combine technical excellence with impeccable design. Here is the story of how we built it, the decisions we made, and the lessons we learned along the way.
                </p>
              </ScrollReveal>

              {/* Section 1 */}
              <ScrollReveal>
                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">
                  1. The Vision Behind Code Eleven
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The software industry is full of agencies that prioritize speed over quality. We wanted to do the opposite - build a studio that treats every line of code as an architectural decision. Code Eleven operates at the intersection of high-end aesthetics and industrial-grade software performance.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Based in Sarajevo but available worldwide, we set out to prove that world-class software can come from anywhere. Our founding principles include technical excellence, impeccable design, radical transparency, and scalability by default.
                </p>
              </ScrollReveal>

              {/* Section 2 */}
              <ScrollReveal>
                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">
                  2. Our Core Services
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Code Eleven covers the full spectrum of modern software development:
                </p>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span><strong className="text-foreground">UI/UX Design</strong> - Immersive digital experiences that balance aesthetics with intuitive functionality</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span><strong className="text-foreground">Full-Stack Development</strong> - Scalable web applications built with modern architectures and clean code</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span><strong className="text-foreground">Mobile App Development</strong> - Native and cross-platform solutions designed for speed and seamless interaction</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span><strong className="text-foreground">AI & Machine Learning</strong> - Intelligent features that solve complex problems and automate workflows</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span><strong className="text-foreground">Blockchain & Web3</strong> - Decentralized solutions and smart contracts for the future of the internet</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span><strong className="text-foreground">Cybersecurity</strong> - Robust security audits and implementations to protect digital assets</span>
                  </li>
                </ul>
              </ScrollReveal>

              {/* Section 3 */}
              <ScrollReveal>
                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">
                  3. The Technology Stack
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Choosing the right tech stack was critical. We needed tools that scale, perform, and allow rapid iteration. Here is what powers Code Eleven projects:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  <div className="bg-muted/30 border border-foreground/10 rounded-xl p-4">
                    <h4 className="font-heading font-bold text-foreground mb-2">Frontend</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>React & Next.js</li>
                      <li>Vue & Nuxt</li>
                      <li>Three.js & WebGL</li>
                      <li>GSAP Animations</li>
                      <li>Tailwind CSS</li>
                    </ul>
                  </div>
                  <div className="bg-muted/30 border border-foreground/10 rounded-xl p-4">
                    <h4 className="font-heading font-bold text-foreground mb-2">Backend</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>Node.js</li>
                      <li>Python / Django</li>
                      <li>Go</li>
                      <li>GraphQL</li>
                      <li>RESTful APIs</li>
                    </ul>
                  </div>
                  <div className="bg-muted/30 border border-foreground/10 rounded-xl p-4">
                    <h4 className="font-heading font-bold text-foreground mb-2">Infrastructure</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>AWS & Google Cloud</li>
                      <li>Docker & Kubernetes</li>
                      <li>PostgreSQL</li>
                      <li>Redis & MongoDB</li>
                    </ul>
                  </div>
                  <div className="bg-muted/30 border border-foreground/10 rounded-xl p-4">
                    <h4 className="font-heading font-bold text-foreground mb-2">Web3 & Emerging</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>Solidity Smart Contracts</li>
                      <li>Ethers.js / Web3.js</li>
                      <li>IPFS</li>
                      <li>TensorFlow & OpenAI</li>
                    </ul>
                  </div>
                </div>
              </ScrollReveal>

              {/* Section 4 */}
              <ScrollReveal>
                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">
                  4. How We Operate - Our Methodology
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Our approach is rooted in profound technical expertise and a relentless pursuit of perfection. We don't just write code - we architect digital longevity.
                </p>
                <div className="space-y-4 mb-6">
                  <div className="bg-muted/30 border border-foreground/10 rounded-xl p-4">
                    <h4 className="font-heading font-bold text-foreground mb-1">Phase 1: Discovery & Alignment</h4>
                    <p className="text-sm text-muted-foreground">We dive deep into the client's domain, dissecting core challenges and aligning on a technical vision that serves business goals.</p>
                  </div>
                  <div className="bg-muted/30 border border-foreground/10 rounded-xl p-4">
                    <h4 className="font-heading font-bold text-foreground mb-1">Phase 2: Architecture & Design</h4>
                    <p className="text-sm text-muted-foreground">We blueprint the solution, selecting the optimal stack and designing systems optimized for scalability, security, and performance.</p>
                  </div>
                  <div className="bg-muted/30 border border-foreground/10 rounded-xl p-4">
                    <h4 className="font-heading font-bold text-foreground mb-1">Phase 3: Precision Engineering</h4>
                    <p className="text-sm text-muted-foreground">We build with unrelenting rigor - clean code, exhaustive testing, and transparent iterative progress tracking.</p>
                  </div>
                  <div className="bg-muted/30 border border-foreground/10 rounded-xl p-4">
                    <h4 className="font-heading font-bold text-foreground mb-1">Phase 4: Deployment & Scale</h4>
                    <p className="text-sm text-muted-foreground">Seamless rollout, performance optimization, and rigorous handoff. Every product is battle-tested and production-ready.</p>
                  </div>
                </div>
              </ScrollReveal>

              {/* Section 5 */}
              <ScrollReveal>
                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">
                  5. Featured Projects
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Some of the projects we have worked on showcase the diversity of our capabilities:
                </p>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span><strong className="text-foreground">Roarington Metaland</strong> - A metaverse platform in the automotive space, combining immersive 3D experiences with blockchain technology</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span><strong className="text-foreground">PoveziMe</strong> - A mobility and ridesharing platform designed for seamless user interaction and real-time connectivity</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span><strong className="text-foreground">DeFinity Admin</strong> - A fintech and blockchain admin dashboard for managing decentralized finance operations</span>
                  </li>
                </ul>
              </ScrollReveal>

              {/* Section 6 */}
              <ScrollReveal>
                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">
                  6. QA and Quality at the Core
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  As the QA Security Expert at Code Eleven, I bring the same testing rigor to our studio projects that I apply to every web application I test. Every product goes through comprehensive quality assurance:
                </p>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span>Automated testing with Playwright and k6 for performance validation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span>Security audits using ZAP and SonarQube for code quality</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span>Cross-browser and mobile testing across real devices</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span>CI/CD pipeline integration for continuous quality validation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span>Accessibility and SEO audits as part of the delivery process</span>
                  </li>
                </ul>
              </ScrollReveal>

              {/* Section 7 */}
              <ScrollReveal>
                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">
                  7. Lessons Learned
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Building Code Eleven taught us valuable lessons that apply to any software project:
                </p>
                <ul className="space-y-3 text-muted-foreground mb-6">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span><strong className="text-foreground">Quality over speed</strong> - Rushing to ship creates technical debt. Investing in architecture early pays off exponentially</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span><strong className="text-foreground">Design is engineering</strong> - Great design is not decoration, it is a core engineering discipline</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span><strong className="text-foreground">Test everything</strong> - Automated and manual testing are not optional, they are the foundation of reliable software</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold mt-0.5">-</span>
                    <span><strong className="text-foreground">Transparency builds trust</strong> - Clients appreciate honest communication about timelines, challenges, and trade-offs</span>
                  </li>
                </ul>
              </ScrollReveal>

              {/* Section 8 */}
              <ScrollReveal>
                <h2 className="text-2xl font-heading font-bold mt-12 mb-4 text-foreground">
                  8. What is Next for Code Eleven
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We are expanding our capabilities in AI-powered development, deeper Web3 integrations, and building tools that help other developers work more efficiently. The goal remains the same - create software that is as beautiful as it is robust.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  If you are looking for a team that treats your project with the same care as their own, check out what we are building at Code Eleven.
                </p>
              </ScrollReveal>

              {/* CTA */}
              <ScrollReveal>
                <div className="bg-primary/5 border-2 border-primary/20 rounded-2xl p-6 md:p-8 mt-12">
                  <h3 className="text-xl font-heading font-bold mb-3 text-foreground">
                    Check Out Code Eleven Studio
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Visit our studio website to see our full portfolio, services, and how we can help bring your digital vision to life.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild className="rounded-full">
                      <a href="https://code-eleven.dev/" target="_blank" rel="noopener noreferrer">
                        Visit Code Eleven
                        <ExternalLink className="w-4 h-4 ml-2" />
                      </a>
                    </Button>
                    <Button asChild variant="outline" className="rounded-full">
                      <Link to="/qa-engineer-sarajevo">
                        About Me
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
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

export default BuildingCodeElevenStudio;
