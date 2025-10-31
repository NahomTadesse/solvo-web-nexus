import { useState } from "react";
import CaseStudyCard from "@/components/CaseStudyCard";
import { Button } from "@/components/ui/button";
import caseFintech from "@/assets/case-fintech.jpg";
import caseHealthcare from "@/assets/case-healthcare.jpg";
import caseRetail from "@/assets/case-retail.jpg";

const Work = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const caseStudies = [
    {
      id: "fintech-platform",
      title: "FinTech Trading Platform",
      client: "Global Financial Services",
      summary: "Real-time trading platform serving 100K+ active users with 99.99% uptime and advanced analytics.",
      image: caseFintech,
      tags: ["Fintech", "Web App", "React"],
      industry: "Finance",
    },
    {
      id: "healthcare-app",
      title: "Healthcare Patient Portal",
      client: "Leading Healthcare Provider",
      summary: "HIPAA-compliant patient portal improving care coordination for 50K+ patients with secure messaging.",
      image: caseHealthcare,
      tags: ["Healthcare", "Mobile App", "Security"],
      industry: "Healthcare",
    },
    {
      id: "retail-platform",
      title: "E-Commerce Platform",
      client: "Multi-Brand Retailer",
      summary: "Omnichannel retail platform increasing conversion rates by 45% with AI-powered recommendations.",
      image: caseRetail,
      tags: ["Retail", "E-Commerce", "AWS"],
      industry: "Retail",
    },
  ];

  const filters = ["All", "Finance", "Healthcare", "Retail", "Education"];

  const filteredCases = activeFilter === "All"
    ? caseStudies
    : caseStudies.filter(study => study.industry === activeFilter);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            Our Work
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto animate-fade-in-up">
            Real-world solutions delivering measurable business impact
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-secondary sticky top-20 z-40 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "default" : "outline"}
                onClick={() => setActiveFilter(filter)}
                className={activeFilter === filter ? "bg-accent hover:bg-accent/90 text-accent-foreground" : ""}
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((study, index) => (
              <div key={study.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                <CaseStudyCard {...study} />
              </div>
            ))}
          </div>
          {filteredCases.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "200+", label: "Projects Completed" },
              { value: "50+", label: "Happy Clients" },
              { value: "15+", label: "Years Experience" },
              { value: "99%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <div key={stat.label} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="text-4xl md:text-5xl font-bold text-accent mb-2">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Work;
