import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Cloud, Smartphone, Brain, Palette, TrendingUp } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import CaseStudyCard from "@/components/CaseStudyCard";
import heroBg from "@/assets/hero-bg.jpg";
import caseFintech from "@/assets/case-fintech.jpg";
import caseHealthcare from "@/assets/case-healthcare.jpg";
import caseRetail from "@/assets/case-retail.jpg";

const Home = () => {
  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "Tailored solutions built to scale with your business needs and goals.",
    },
    {
      icon: Smartphone,
      title: "Web & Mobile Applications",
      description: "User-centric digital products that engage and delight your customers.",
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      description: "Seamless deployment, automation, and optimization in the cloud.",
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      description: "Intelligent systems that learn, predict, and automate processes.",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "Research-driven interface and experience design that converts.",
    },
    {
      icon: TrendingUp,
      title: "Digital Transformation",
      description: "Strategic technology guidance to modernize your business.",
    },
  ];

  const caseStudies = [
    {
      id: "fintech-platform",
      title: "FinTech Trading Platform",
      client: "Global Financial Services",
      summary: "Real-time trading platform serving 100K+ active users with 99.99% uptime.",
      image: caseFintech,
      tags: ["Fintech", "Web App", "React"],
    },
    {
      id: "healthcare-app",
      title: "Healthcare Patient Portal",
      client: "Leading Healthcare Provider",
      summary: "HIPAA-compliant patient portal improving care coordination for 50K+ patients.",
      image: caseHealthcare,
      tags: ["Healthcare", "Mobile App", "Security"],
    },
    {
      id: "retail-platform",
      title: "E-Commerce Platform",
      client: "Multi-Brand Retailer",
      summary: "Omnichannel retail platform increasing conversion rates by 45%.",
      image: caseRetail,
      tags: ["Retail", "E-Commerce", "AWS"],
    },
  ];

  const clients = [
    "Microsoft", "Amazon", "Google", "Apple", "Meta", "Netflix"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-primary/80" />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6">
            Building the Future of Software
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto">
            Scalable, Secure, and Smart solutions that transform your business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/work">
              <Button size="lg" variant="secondary" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                View Our Work <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Company Intro */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              We Transform Ideas Into Reality
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              TechFlow is a leading software development company specializing in custom solutions 
              that drive innovation and growth. With over a decade of experience, we've helped 
              Fortune 500 companies and startups alike build world-class digital products.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive technology solutions tailored to your business needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={service.title} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/services">
              <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                View All Services <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real-world solutions delivering measurable business impact
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div key={study.id} className="animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                <CaseStudyCard {...study} />
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/work">
              <Button variant="default" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                View All Projects <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Trusted By Industry Leaders</h2>
            <p className="text-lg text-muted-foreground">
              Partnering with leading companies worldwide
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {clients.map((client, index) => (
              <div key={client} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="bg-background rounded-lg p-6 hover:shadow-lg transition-shadow">
                  <span className="text-xl font-bold text-muted-foreground">{client}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
            <blockquote className="text-2xl md:text-3xl font-medium text-foreground mb-6 italic">
              "TechFlow transformed our digital presence with their innovative solutions. 
              Their team's expertise and dedication exceeded all expectations."
            </blockquote>
            <p className="text-lg text-muted-foreground">
              — Sarah Johnson, CTO at Global Financial Services
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            Let's discuss how we can help transform your business with cutting-edge technology
          </p>
          <Link to="/contact">
            <Button size="lg" variant="secondary" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              Get in Touch <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
