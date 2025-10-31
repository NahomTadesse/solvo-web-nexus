import { useState } from "react";
import CaseStudyCard from "@/components/CaseStudyCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Award, Target, TrendingUp, Users } from "lucide-react";
import { Link } from "react-router-dom";
import caseFintech from "@/assets/case-fintech.jpg";
import caseHealthcare from "@/assets/case-healthcare.jpg";
import caseRetail from "@/assets/case-retail.jpg";

const Work = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const caseStudies = [
    {
      id: "fintech-platform",
      title: "High-Frequency Trading Platform",
      client: "Global Financial Services Inc.",
      summary: "Built a real-time trading platform processing 10M+ transactions daily with sub-millisecond latency. Implemented advanced risk management, real-time analytics, and multi-region deployment achieving 99.99% uptime.",
      image: caseFintech,
      tags: ["Fintech", "React", "WebSocket", "AWS"],
      industry: "Finance",
    },
    {
      id: "healthcare-app",
      title: "Telemedicine Patient Portal",
      client: "HealthFirst Medical Network",
      summary: "Developed HIPAA-compliant telehealth platform serving 50K+ patients with video consultations, EHR integration, e-prescriptions, and real-time health monitoring. Reduced appointment no-shows by 40%.",
      image: caseHealthcare,
      tags: ["Healthcare", "HIPAA", "Video", "Mobile"],
      industry: "Healthcare",
    },
    {
      id: "retail-platform",
      title: "AI-Powered Omnichannel Platform",
      client: "GlobalMart Retail Group",
      summary: "Created intelligent e-commerce platform with ML-driven personalization, handling 1M+ SKUs across 200+ stores. Increased conversion rates by 45% and reduced cart abandonment by 30%.",
      image: caseRetail,
      tags: ["E-Commerce", "AI/ML", "AWS", "Microservices"],
      industry: "Retail",
    },
    {
      id: "logistics-platform",
      title: "Fleet Management System",
      client: "TransGlobal Logistics",
      summary: "Developed IoT-enabled fleet management platform tracking 5K+ vehicles in real-time. Route optimization reduced fuel costs by 25% and improved delivery times by 35%.",
      image: caseRetail,
      tags: ["Logistics", "IoT", "Real-time", "Maps"],
      industry: "Logistics",
    },
    {
      id: "edtech-platform",
      title: "Adaptive Learning Platform",
      client: "EduTech Academy",
      summary: "Built AI-powered learning management system serving 100K+ students across 500+ courses. Personalized learning paths improved student engagement by 60% and completion rates by 45%.",
      image: caseHealthcare,
      tags: ["EdTech", "AI", "Video", "Analytics"],
      industry: "Education",
    },
    {
      id: "manufacturing-erp",
      title: "Smart Manufacturing ERP",
      client: "IndustrialTech Corp",
      summary: "Implemented cloud-based ERP system integrating production, inventory, and supply chain management. Reduced operational costs by 30% and improved production efficiency by 40%.",
      image: caseFintech,
      tags: ["Manufacturing", "ERP", "Cloud", "Integration"],
      industry: "Manufacturing",
    },
  ];

  const filters = ["All", "Finance", "Healthcare", "Retail", "Logistics", "Education", "Manufacturing"];

  const filteredCases = activeFilter === "All"
    ? caseStudies
    : caseStudies.filter(study => study.industry === activeFilter);

  const stats = [
    { icon: Target, value: "500+", label: "Projects Completed" },
    { icon: Users, value: "200+", label: "Global Clients" },
    { icon: Award, value: "50+", label: "Industry Awards" },
    { icon: TrendingUp, value: "$2B+", label: "Client Revenue Impact" },
  ];

  const achievements = [
    {
      title: "Enterprise Scale",
      description: "Successfully delivered 100+ enterprise-grade applications handling millions of users and billions in transactions."
    },
    {
      title: "Industry Recognition",
      description: "Won 50+ industry awards including Best Software Development Company, Innovation in AI, and Cloud Excellence awards."
    },
    {
      title: "Client Retention",
      description: "95% client retention rate with long-term partnerships spanning 5+ years. Our clients come back because we deliver results."
    },
    {
      title: "Global Impact",
      description: "Our solutions are used by 50M+ end users across 40+ countries, processing billions of transactions annually."
    },
  ];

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
            Our Portfolio
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto mb-8 animate-fade-in-up leading-relaxed">
            Real-world solutions delivering measurable business impact across industries. 
            From startups to Fortune 500 companies, we build software that scales and performs.
          </p>
          <Link to="/contact">
            <Button size="lg" className="border-2 border-white/90 bg-transparent text-white hover:bg-white hover:text-primary shadow-sm hover:shadow-md backdrop-blur-sm">
              Start Your Project <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center">
                    <stat.icon className="w-8 h-8 text-accent" />
                  </div>
                </div>
                <div className="text-4xl md:text-5xl font-bold text-foreground mb-2">{stat.value}</div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-secondary sticky top-20 z-40 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap gap-3 justify-center">
            {filters.map((filter) => (
              <Button
                key={filter}
                variant={activeFilter === filter ? "premium" : "outline"}
                onClick={() => setActiveFilter(filter)}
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
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">Featured Case Studies</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Deep-dive into our most impactful projects and discover how we help businesses 
              achieve their goals through innovative technology solutions.
            </p>
          </div>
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

      {/* Achievements Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">Our Track Record</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Numbers that showcase our commitment to excellence and our clients' success
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {achievements.map((achievement, index) => (
              <Card key={achievement.title} className="hover:shadow-lg transition-all duration-300 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{achievement.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/98 via-primary/95 to-accent/25">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `linear-gradient(hsl(195 100% 50% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(195 100% 50% / 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Ready to Create Your Success Story?</h2>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
            Let's discuss your project and explore how we can help you achieve remarkable results. 
            Schedule a free consultation with our solution architects today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="border-2 border-white/90 bg-transparent text-white hover:bg-white hover:text-primary shadow-sm hover:shadow-md backdrop-blur-sm">
                Get Started <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to="/services">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-md hover:shadow-lg font-bold">
                Explore Services
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Work;
