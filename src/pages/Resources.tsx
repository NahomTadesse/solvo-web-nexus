import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, FileText, Video, Calendar } from "lucide-react";

const Resources = () => {
  const [activeTab, setActiveTab] = useState("all");

  const resources = [
    {
      type: "blog",
      title: "The Future of AI in Software Development",
      excerpt: "Exploring how artificial intelligence is transforming the way we build software and what it means for developers.",
      category: "AI & ML",
      date: "January 15, 2025",
      readTime: "8 min read",
      author: "Sarah Chen",
    },
    {
      type: "whitepaper",
      title: "Cloud Migration Best Practices",
      excerpt: "A comprehensive guide to successfully migrating legacy systems to modern cloud infrastructure.",
      category: "Cloud",
      date: "January 10, 2025",
      readTime: "20 min read",
      author: "Michael Rodriguez",
    },
    {
      type: "blog",
      title: "Building Scalable Microservices",
      excerpt: "Learn the principles and patterns for designing microservices that can handle millions of requests.",
      category: "Architecture",
      date: "January 5, 2025",
      readTime: "12 min read",
      author: "David Kim",
    },
    {
      type: "webinar",
      title: "DevOps in 2025: Tools & Trends",
      excerpt: "Join our live webinar discussing the latest DevOps tools, practices, and industry trends.",
      category: "DevOps",
      date: "February 1, 2025",
      readTime: "60 min",
      author: "TechFlow Team",
    },
    {
      type: "guide",
      title: "Complete Guide to React Performance",
      excerpt: "Optimize your React applications with proven techniques for improving speed and user experience.",
      category: "Frontend",
      date: "December 28, 2024",
      readTime: "15 min read",
      author: "Emily Zhang",
    },
    {
      type: "blog",
      title: "Security Best Practices for Modern Apps",
      excerpt: "Essential security measures every development team should implement to protect user data.",
      category: "Security",
      date: "December 20, 2024",
      readTime: "10 min read",
      author: "James Wilson",
    },
  ];

  const categories = [
    "all",
    "AI & ML",
    "Cloud",
    "Architecture",
    "DevOps",
    "Frontend",
    "Security",
  ];

  const filteredResources =
    activeTab === "all"
      ? resources
      : resources.filter((r) => r.category === activeTab);

  const getIcon = (type: string) => {
    switch (type) {
      case "blog":
        return <BookOpen className="w-5 h-5" />;
      case "whitepaper":
        return <FileText className="w-5 h-5" />;
      case "webinar":
        return <Video className="w-5 h-5" />;
      case "guide":
        return <FileText className="w-5 h-5" />;
      default:
        return <BookOpen className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "blog":
        return "bg-blue-500/10 text-blue-600";
      case "whitepaper":
        return "bg-purple-500/10 text-purple-600";
      case "webinar":
        return "bg-red-500/10 text-red-600";
      case "guide":
        return "bg-green-500/10 text-green-600";
      default:
        return "bg-gray-500/10 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/98 via-primary/95 to-accent/25">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `linear-gradient(hsl(195 100% 50% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(195 100% 50% / 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in text-white">
            Resources & Insights
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto animate-fade-in-up leading-relaxed">
            Expert knowledge, industry insights, and practical guides from our team of experienced engineers and architects
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 bg-secondary sticky top-20 z-40 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeTab === category ? "default" : "outline"}
                onClick={() => setActiveTab(category)}
                className={
                  activeTab === category
                    ? "bg-accent hover:bg-accent/90 text-accent-foreground capitalize"
                    : "capitalize"
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredResources.map((resource, index) => (
              <div
                key={resource.title}
                className="animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="h-full hover:shadow-lg transition-all hover:border-accent group">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`p-2 rounded-lg ${getTypeColor(resource.type)}`}>
                        {getIcon(resource.type)}
                      </div>
                      <Badge variant="secondary" className="capitalize">
                        {resource.type}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-accent transition-colors">
                      {resource.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 flex-grow">
                      {resource.excerpt}
                    </p>
                    <div className="border-t border-border pt-4 space-y-2">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        <span>{resource.date}</span>
                        <span>•</span>
                        <span>{resource.readTime}</span>
                      </div>
                      <p className="text-sm font-medium text-foreground">
                        By {resource.author}
                      </p>
                      <Badge className="bg-accent/10 text-accent hover:bg-accent/20">
                        {resource.category}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
          {filteredResources.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                No resources found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Stay Updated
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Subscribe to our newsletter for the latest insights, guides, and industry news.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-3 rounded-lg border border-border bg-background text-foreground flex-grow max-w-md"
              />
              <Button
                size="lg"
                variant="premium"
              >
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Resources;
