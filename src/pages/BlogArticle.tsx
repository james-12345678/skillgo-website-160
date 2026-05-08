import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Footer from "@/components/Footer";
import { ChevronDown, ArrowLeft } from "lucide-react";

interface BlogContent {
  slug: string;
  title: string;
  description: string;
  date: string;
  readTime: string;
  sections: {
    heading: string;
    content: string;
  }[];
}

const blogArticles: Record<string, BlogContent> = {
  "future-of-personal-ai": {
    slug: "future-of-personal-ai",
    title: "What Is the Global AI Talent Market?",
    description: "The emerging ecosystem where AI‑native workers are connected, matched, and verified using AI‑driven tools.",
    date: "2024",
    readTime: "5 min read",
    sections: [
      {
        heading: "Understanding the Global AI Talent Market",
        content:
          "The Global AI Talent Market is the emerging ecosystem where AI‑native workers—engineers, designers, marketers, students, and independent builders—are connected, matched, and verified using AI‑driven tools.\n\nUnlike traditional job boards, the Global AI Talent Market doesn't just match resumes to titles. It focuses on AI‑literacy, prompt‑driven problem‑solving, and human‑AI collaboration as core, measurable skills.\n\nEmployers are no longer asking only \"Can you code?\" but \"Can you think with AI?\" This shift is creating a new class of roles—AI‑product owners, AI‑project managers, AI‑community builders, and AI‑augmented frontline workers—whose skills are fluid, project‑based, and hard to assess with old‑style CVs.",
      },
      {
        heading: "Skillgo's Role",
        content:
          "Skillgo is part of this movement, helping AI‑native builders prove their Human‑AI Craft through real projects and reflective workflows, and enabling recruiters to see how candidates actually work with AI.\n\n👉 Join the Global AI Talent Market at skillgo.africa.",
      },
    ],
  },
  "education-revolution": {
    slug: "education-revolution",
    title: "Why the Global AI Talent Market Is Growing Fast",
    description: "Workforce talent shortages and the rise of AI-native builders are reshaping how companies find and hire.",
    date: "2024",
    readTime: "5 min read",
    sections: [
      {
        heading: "AI as a Core Requirement",
        content:
          "The Global AI Talent Market is growing fast because AI is no longer a \"nice‑to‑have\" but a core requirement across almost every domain—technology, education, healthcare, finance, and even manufacturing.\n\nWorkforce‑research reports show that AI model and application development and AI‑literacy are among the hardest‑to‑fill skills worldwide, with large gaps between what companies need and what talent is available.",
      },
      {
        heading: "Where Companies Are Looking",
        content:
          "This is where the Global AI Talent Market steps in. Instead of waiting for universities to catch up, companies are turning to hybrid, AI‑native talent pools—freelancers, gig workers, and self‑taught builders who are already shipping AI‑powered projects.\n\nSkillgo supports this shift by giving AI‑native builders a way to verify their Human‑AI Craft once and reuse it everywhere, while giving recruiters clearer, project‑based proof of AI‑savviness.\n\n👉 Join the Global AI Talent Market at skillgo.africa.",
      },
    ],
  },
  "enterprise-intelligence": {
    slug: "enterprise-intelligence",
    title: "How the Global AI Talent Market Changes Hiring",
    description: "From CV-centric resumes to behavior-centric verification of AI-driven work.",
    date: "2024",
    readTime: "5 min read",
    sections: [
      {
        heading: "The Shift from CV-Centric to Behavior-Centric",
        content:
          "The Global AI Talent Market is quietly changing how hiring actually works—from CV‑centric resumes to behavior‑centric verification of AI‑driven work.\n\nIn the past, recruiters relied on degrees, experience, and short interviews. Today, AI‑agents can draft job descriptions, screen cover letters, and even schedule interviews, freeing up humans to focus on real‑world judgment.",
      },
      {
        heading: "How the Global AI Talent Market Transforms Hiring",
        content:
          "The Global AI Talent Market turbo‑charges this shift by:\n\n• Turning AI‑native builders' projects into verifiable proof\n\n• Enabling recruiters to see workflows, iteration, and collaboration, not just final outputs\n\n• Making Human‑AI Craft a repeatable, standardized skill that can be trusted across geographies\n\nSkillgo is building into this ecosystem, giving builders a way to show and verify their skills, and giving recruiters a way to trust what they see without relying only on generic claims.\n\n👉 Join the Global AI Talent Market at skillgo.africa.",
      },
    ],
  },
};

const BlogArticle = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set([0]));

  if (!slug || !blogArticles[slug]) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Article Not Found</h1>
          <Button asChild>
            <Link to="/blog">Back to Blog</Link>
          </Button>
        </div>
      </div>
    );
  }

  const article = blogArticles[slug];

  const toggleSection = (index: number) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedSections(newExpanded);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Article Header */}
      <section className="py-12 sm:py-16 bg-gradient-to-br from-logo-blue/5 to-logo-gold/5 border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <Button
            variant="ghost"
            asChild
            className="mb-8 text-logo-blue hover:text-logo-blue/80"
          >
            <Link to="/blog" className="flex items-center">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Blog
            </Link>
          </Button>

          <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            {article.title}
          </h1>
          <p className="text-lg text-foreground/70 mb-6">
            {article.description}
          </p>
          <div className="flex items-center gap-4 text-sm text-foreground/60">
            <span>{article.date}</span>
            <span>•</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-12 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
          <div className="space-y-4">
            {article.sections.map((section, index) => (
              <Card
                key={index}
                className="border border-slate-200 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleSection(index)}
                  className="w-full"
                >
                  <CardHeader className="pb-4 hover:bg-slate-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg sm:text-xl text-foreground">
                        {section.heading}
                      </CardTitle>
                      <ChevronDown
                        className={`h-5 w-5 text-logo-blue transition-transform duration-300 ${
                          expandedSections.has(index) ? "rotate-180" : ""
                        }`}
                      />
                    </div>
                  </CardHeader>
                </button>

                {expandedSections.has(index) && (
                  <CardContent className="bg-slate-50/50 border-t border-slate-200 pt-6">
                    <p className="text-foreground/80 leading-relaxed">
                      {section.content}
                    </p>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>

          {/* Related Articles */}
          <div className="mt-16 pt-12 border-t border-slate-200">
            <h2 className="text-2xl font-bold mb-8">More Articles</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {Object.values(blogArticles)
                .filter((a) => a.slug !== slug)
                .map((relatedArticle) => (
                  <Card
                    key={relatedArticle.slug}
                    className="border border-slate-200 hover:border-logo-blue/30 transition-all duration-300 overflow-hidden group cursor-pointer"
                    onClick={() => navigate(`/blog/${relatedArticle.slug}`)}
                  >
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg group-hover:text-logo-blue transition-colors">
                        {relatedArticle.title}
                      </CardTitle>
                      <CardDescription className="text-xs text-foreground/60">
                        {relatedArticle.date} • {relatedArticle.readTime}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-foreground/70">
                        {relatedArticle.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogArticle;
