import { Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen } from "lucide-react";

const Blog = () => {
  const blogPosts = [
    {
      slug: "future-of-personal-ai",
      title: "What Is the Global AI Talent Market?",
      description: "The emerging ecosystem where AI‑native workers are connected, matched, and verified using AI‑driven tools.",
      date: "2024",
      readTime: "6 min read",
    },
    {
      slug: "education-revolution",
      title: "Why the Global AI Talent Market Is Growing Fast",
      description: "The emerging ecosystem where talent shortages, emerging markets, and AI hybrid teams are reshaping how companies find and hire.",
      date: "2024",
      readTime: "6 min read",
    },
    {
      slug: "enterprise-intelligence",
      title: "How the Global AI Talent Market Changes Hiring",
      description: "From CV‑centric resumes to behavior‑centric verification of AI‑driven work.",
      date: "2024",
      readTime: "7 min read",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-6 sm:py-8 lg:py-10 bg-gradient-to-br from-logo-blue/5 to-logo-gold/5">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center gap-2 mb-4">
              <BookOpen className="h-8 w-8 text-logo-blue" />
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-logo-blue to-logo-gold bg-clip-text text-transparent">
                Blog
              </h1>
            </div>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Insights on AI skills, talent development, and the future of work
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <div className="grid gap-6 md:gap-8">
            {blogPosts.map((post) => (
              <Card
                key={post.slug}
                className="border border-slate-200 hover:border-logo-blue/30 transition-all duration-300 overflow-hidden group"
              >
                <CardHeader className="pb-2 p-4">
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <div>
                      <CardTitle className="text-base sm:text-lg font-bold text-foreground group-hover:text-logo-blue transition-colors">
                        {post.title}
                      </CardTitle>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-foreground/60">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <CardDescription className="text-sm text-foreground/70 mb-3">
                    {post.description}
                  </CardDescription>
                  <Link to={`/blog/${post.slug}`}>
                    <Button
                      variant="outline"
                      className="border-logo-gold/30 text-logo-gold hover:bg-logo-gold hover:text-white transition-all text-sm py-1 h-auto px-3"
                    >
                      Read Article
                      <ArrowRight className="ml-2 h-3 w-3" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
