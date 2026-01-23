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
  }
];

const RelatedPosts = ({ currentSlug }: RelatedPostsProps) => {
  const relatedPosts = allPosts.filter(post => post.slug !== currentSlug);

  return (
    <section className="py-12 md:py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-heading font-bold mb-8 text-foreground text-center">
              📚 Related Posts
            </h2>
            
            <div className="grid gap-6">
              {relatedPosts.map((post, index) => (
                <Link 
                  key={post.slug} 
                  to={`/blog/${post.slug}`}
                  className="group block"
                >
                  <article className="bg-card border-2 border-foreground/10 rounded-2xl p-5 transition-all hover:shadow-lg hover:border-primary/30">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.tags.map(tag => (
                        <Badge key={tag} variant="secondary" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <h3 className="font-heading font-bold text-lg mb-2 text-foreground group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-3">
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