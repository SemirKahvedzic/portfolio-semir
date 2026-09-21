import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import ScrollReveal from "@/components/ScrollReveal";

interface RelatedPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
}

interface RelatedPostsProps {
  currentSlug: string;
}

const allPosts: RelatedPost[] = [
  {
    slug: "how-qa-background-helps-build-applications-from-scratch",
    title: "How My QA Background Helps Me Build Applications From Scratch",
    excerpt: "How years of breaking other people's code became an advantage when building apps from the first line.",
    date: "September 21, 2026",
    tags: ["QA to Developer", "Software Development"]
  },
  {
    slug: "claude-code-jira-slack-mcp-workflow",
    title: "Claude Code + Jira + Slack MCP: How It Works and Why It Matters",
    excerpt: "How Claude Code connects to Jira and Slack via MCP connectors and what it unlocks for dev and QA.",
    date: "May 19, 2026",
    tags: ["Claude Code", "MCP Connectors"]
  },
  {
    slug: "how-vibe-coding-affects-developers-and-qa",
    title: "How Vibe Coding Affects Developers and Its Impact on QA",
    excerpt: "What AI-generated code and looser specs mean for engineers and QA teams.",
    date: "April 25, 2026",
    tags: ["Vibe Coding", "QA Engineering"]
  },
  {
    slug: "human-skills-are-the-new-tech-skills",
    title: "Human Skills Are the New Tech Skills in 2026",
    excerpt: "Why critical thinking and communication matter more than coding in the age of AI.",
    date: "April 13, 2026",
    tags: ["Human Skills", "AI & Future"]
  },
  {
    slug: "qa-positions-explained-complete-guide",
    title: "All QA Positions Explained: A Complete Guide to Quality Assurance Roles",
    excerpt: "Explore every QA position from Manual Tester to QA Director with skills and career paths.",
    date: "April 7, 2026",
    tags: ["QA Roles", "Career Guide"]
  },
  {
    slug: "qa-game-testing-guide",
    title: "QA Game Testing - What I Learned Testing 3D Experiences Across Platforms",
    excerpt: "From testing 3D showrooms and old-timer racing for Roarington to cross-platform QA challenges.",
    date: "March 26, 2026",
    tags: ["Game Testing", "Cross-Platform"]
  },
  {
    slug: "qa-engineer-career-path-salary-guide-2026",
    title: "QA Engineer Career Path & Salary Guide 2026",
    excerpt: "Career paths, salary benchmarks, and actionable tips to grow your QA career.",
    date: "March 25, 2026",
    tags: ["QA Career", "Salary Guide"]
  },
  {
    slug: "building-code-eleven-studio",
    title: "Building Code Eleven: A Creative Software Studio",
    excerpt: "How we built Code Eleven - a creative software studio for premium digital products.",
    date: "March 20, 2026",
    tags: ["Software Studio", "Full-Stack"]
  },
  {
    slug: "k6-load-testing-guide",
    title: "k6 Load Testing Guide: Scripts, Thresholds & CI/CD",
    excerpt: "Write k6 scripts, set thresholds, and integrate load testing into CI/CD.",
    date: "March 7, 2026",
    tags: ["k6", "Load Testing"]
  },
  {
    slug: "mobile-app-testing-guide",
    title: "Mobile App Testing Guide: Strategies, Tools & Workflows",
    excerpt: "Complete guide to mobile testing with Appium, BrowserStack, and CI/CD integration.",
    date: "March 4, 2026",
    tags: ["Mobile Testing", "Appium"]
  },
  {
    slug: "ai-testing-qa-engineer-guide-2026",
    title: "AI Testing in 2026: How AI Helps QA Engineers",
    excerpt: "How AI is transforming QA testing - from test generation to self-healing locators.",
    date: "February 25, 2026",
    tags: ["AI Testing", "QA Engineering"]
  },
  {
    slug: "consent-mode-v2-gtm-analytics-guide",
    title: "Consent Mode v2: GTM, Google Analytics & Search Console Guide",
    excerpt: "Implement Consent Mode v2 with GTM, GA4, and Search Console for privacy compliance.",
    date: "February 23, 2026",
    tags: ["Consent Mode", "GTM"]
  },
  {
    slug: "performance-testing-guide-tools-workflow",
    title: "Performance Testing Guide: Tools, Workflow & Best Practices",
    excerpt: "Complete guide to load testing, stress testing, and benchmarking with k6, JMeter, and Lighthouse.",
    date: "February 18, 2026",
    tags: ["Performance Testing", "Load Testing"]
  },
  {
    slug: "why-seo-matters-for-your-website",
    title: "Why SEO Matters: A Developer's Guide to SEO",
    excerpt: "Learn why SEO is critical and how to optimize your website for search engines.",
    date: "February 18, 2026",
    tags: ["SEO", "Web Development"]
  },
  {
    slug: "how-i-test-web-apps-qa-engineer-sarajevo",
    title: "How I Test Web Apps as a QA Engineer in Sarajevo",
    excerpt: "A behind-the-scenes look at my QA testing workflow, tools, and methodologies.",
    date: "January 20, 2026",
    tags: ["QA Testing", "Web Apps"]
  },
  {
    slug: "playwright-automation-testing-example",
    title: "Playwright Automation Testing Example (Real Test Framework)",
    excerpt: "Step-by-step guide to building a real Playwright test automation framework.",
    date: "January 15, 2026",
    tags: ["Playwright", "Automation"]
  },
  {
    slug: "manual-testing-checklist-web-apps",
    title: "Manual Testing Checklist for Web Apps (QA Workflow)",
    excerpt: "A comprehensive manual testing checklist covering all essential testing areas.",
    date: "January 10, 2026",
    tags: ["Manual Testing", "Checklist"]
  },
  {
    slug: "zap-pentesting-guide-qa-engineers",
    title: "ZAP Pentesting Guide for QA Engineers",
    excerpt: "Learn how to use ZAP for web application penetration testing.",
    date: "February 5, 2026",
    tags: ["ZAP", "Pentesting"]
  },
  {
    slug: "sonarqube-code-quality-testing-guide",
    title: "SonarQube Code Quality Testing Guide for QA Teams",
    excerpt: "Use SonarQube for static code analysis and quality gates.",
    date: "February 10, 2026",
    tags: ["SonarQube", "Code Quality"]
  }
];

const parseDate = (dateStr: string) => new Date(dateStr);

const RelatedPosts = ({ currentSlug }: RelatedPostsProps) => {
  const relatedPosts = allPosts
    .filter(post => post.slug !== currentSlug)
    .sort((a, b) => parseDate(b.date).getTime() - parseDate(a.date).getTime())
    .slice(0, 3);

  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-xl sm:text-2xl font-heading font-bold mb-6 sm:mb-8 text-foreground text-center">
              📚 Related Posts
            </h2>
            
            <div className="grid gap-4 sm:gap-6">
              {relatedPosts.map((post, index) => (
                <Link 
                  key={post.slug} 
                  to={`/blog/${post.slug}`}
                  className="group block"
                >
                  <article className="bg-card border-2 border-foreground/10 rounded-xl sm:rounded-2xl p-4 sm:p-5 transition-all hover:shadow-lg hover:border-primary/30">
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                      {post.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-[10px] sm:text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <h3 className="font-heading font-bold text-base sm:text-lg mb-1.5 sm:mb-2 text-foreground group-hover:text-primary transition-colors leading-tight">
                      {post.title}
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-muted-foreground mb-2 sm:mb-3 line-clamp-2">
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Calendar className="w-3 h-3" />
                        {post.date}
                      </span>
                      
                      <span className="flex items-center gap-1 text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                        Read more
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default RelatedPosts;