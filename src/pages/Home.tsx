import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Cloud, Smartphone, Brain, Palette, TrendingUp, Award, Users, Zap, Shield, BarChart, CheckCircle } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import CaseStudyCard from "@/components/CaseStudyCard";
import { Card, CardContent } from "@/components/ui/card";
import heroBg from "@/assets/hero-bg.jpg";
import caseFintech from "@/assets/case-fintech.jpg";
import caseHealthcare from "@/assets/case-healthcare.jpg";
import caseRetail from "@/assets/case-retail.jpg";

const Home = () => {
  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "Enterprise-grade applications built with cutting-edge technologies. Full-stack development from microservices architecture to complex integrations, designed to scale with your business.",
      slug: "custom-software-development"
    },
    {
      icon: Smartphone,
      title: "Web & Mobile Applications",
      description: "Cross-platform mobile and progressive web apps that deliver seamless experiences. Native performance with unified codebases, optimized for iOS, Android, and web.",
      slug: "web-mobile-applications"
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      description: "Cloud-native infrastructure on AWS, Azure, and GCP. Automated CI/CD pipelines, containerization, orchestration, and infrastructure as code for rapid, reliable deployments.",
      slug: "cloud-devops"
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      description: "Intelligent systems powered by machine learning, deep learning, and NLP. Predictive analytics, computer vision, recommendation engines, and process automation that drive data-driven decisions.",
      slug: "ai-machine-learning"
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "User-centered design backed by research and testing. From wireframes to high-fidelity prototypes, we create interfaces that are beautiful, intuitive, and conversion-optimized.",
      slug: "ui-ux-design"
    },
    {
      icon: TrendingUp,
      title: "Digital Transformation",
      description: "Strategic technology consulting to modernize legacy systems. We help enterprises embrace cloud, automate workflows, and implement cutting-edge solutions that future-proof their business.",
      slug: "consulting-digital-transformation"
    },
  ];

  const caseStudies = [
    {
      id: "fintech-platform",
      title: "Real-Time Trading Platform",
      client: "Global Financial Services",
      summary: "Built a high-frequency trading platform processing 10M+ transactions daily with sub-millisecond latency. Deployed on multi-region AWS infrastructure with 99.99% uptime guarantee.",
      image: caseFintech,
      tags: ["Fintech", "React", "WebSocket", "AWS"],
    },
    {
      id: "healthcare-app",
      title: "Telemedicine Patient Portal",
      client: "Leading Healthcare Network",
      summary: "HIPAA-compliant telehealth platform serving 50K+ patients. Integrated video consultations, EHR systems, prescription management, and real-time health monitoring.",
      image: caseHealthcare,
      tags: ["Healthcare", "HIPAA", "Video", "Mobile"],
    },
    {
      id: "retail-platform",
      title: "AI-Powered E-Commerce Platform",
      client: "Multi-Brand Retail Group",
      summary: "Omnichannel retail platform with ML-driven personalization increasing conversion rates by 45% and reducing cart abandonment by 30%. Handles 1M+ SKUs across 200+ stores.",
      image: caseRetail,
      tags: ["E-Commerce", "AI/ML", "AWS", "React Native"],
    },
  ];

  const stats = [
    { icon: Award, value: "500+", label: "Projects Delivered" },
    { icon: Users, value: "200+", label: "Enterprise Clients" },
    { icon: Zap, value: "99.9%", label: "Uptime Guarantee" },
    { icon: BarChart, value: "$2B+", label: "Client Revenue Impact" },
  ];

  const clients = [
    "Microsoft", "Amazon", "Google", "Apple", "Meta", "Netflix", "Spotify", "Tesla"
  ];

  const benefits = [
    {
      title: "Battle-Tested Methodologies",
      description: "Agile development with continuous integration, automated testing, and iterative delivery ensuring quality at every stage."
    },
    {
      title: "Security & Compliance First",
      description: "SOC 2, HIPAA, GDPR compliant development practices. Security audits, penetration testing, and encryption built into every layer."
    },
    {
      title: "Transparent Communication",
      description: "Real-time project visibility through dedicated dashboards, daily standups, sprint reviews, and 24/7 support channels."
    },
    {
      title: "Scalable Architecture",
      description: "Cloud-native solutions designed to handle growth from MVP to millions of users without costly rewrites or downtime."
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/98 via-primary/95 to-accent/25" />
          {/* Tech grid overlay */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `linear-gradient(hsl(195 100% 50% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(195 100% 50% / 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center animate-fade-in">
          <div className="mb-6">
            <span className="inline-block px-4 py-2 bg-accent/20 backdrop-blur-sm border border-accent/50 rounded-full text-accent-foreground text-sm font-semibold mb-4">
              Enterprise Software Development
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6 leading-tight">
            Building the Future<br />of Software
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl text-primary-foreground/90 mb-12 max-w-4xl mx-auto leading-relaxed">
            We architect, develop, and deploy enterprise-grade solutions that scale. 
            From startups to Fortune 500 companies, we transform ambitious ideas into production-ready software.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/work">
              <Button size="lg" variant="premium">
                View Our Work <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline">
                Get in Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-background border-b border-border">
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

      {/* Company Intro */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-8 text-foreground">
              Technology Partner You Can Trust
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-6">
              TechFlow is a leading software development company specializing in custom enterprise solutions 
              that drive innovation, efficiency, and growth. With over a decade of experience and 500+ successful projects, 
              we've helped Fortune 500 companies, fast-growing startups, and everything in between build world-class digital products.
            </p>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Our team of 200+ engineers, architects, designers, and consultants brings deep expertise across 
              modern technologies, cloud platforms, AI/ML, and industry-specific domains. We don't just write code—we 
              architect solutions that solve complex business problems and deliver measurable ROI.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">Comprehensive Technology Solutions</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              End-to-end software development services tailored to your business needs. 
              From strategy and design to development, deployment, and ongoing support—we handle it all.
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
              <Button variant="premium" size="lg">
                View All Services <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Why Leading Companies Choose TechFlow</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              We combine technical excellence with business acumen to deliver solutions that don't just work—they excel.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card key={benefit.title} className="hover:shadow-lg transition-all duration-300 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <h3 className="text-xl font-semibold text-foreground">{benefit.title}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">Featured Success Stories</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Real-world solutions delivering measurable business impact. From improving efficiency to 
              generating millions in revenue—our work speaks for itself.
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
              <Button variant="premium" size="lg">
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
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">Trusted By Industry Leaders</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              Partnering with the world's most innovative companies to build software that matters
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-8 items-center max-w-5xl mx-auto">
            {clients.map((client, index) => (
              <div key={client} className="text-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="bg-background rounded-xl p-8 hover:shadow-lg transition-all duration-300 border border-border hover:border-accent">
                  <span className="text-2xl font-bold text-foreground">{client}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-8 hover:shadow-lg transition-shadow animate-fade-in-up">
                <blockquote className="text-xl md:text-2xl font-medium text-foreground mb-6 italic leading-relaxed">
                  "TechFlow transformed our digital infrastructure with their innovative cloud solutions. 
                  The platform they built handles 10 million transactions daily with zero downtime. Their technical expertise is unmatched."
                </blockquote>
                <div>
                  <p className="font-semibold text-foreground">Sarah Johnson</p>
                  <p className="text-muted-foreground">CTO, Global Financial Services</p>
                </div>
              </Card>
              <Card className="p-8 hover:shadow-lg transition-shadow animate-fade-in-up" style={{ animationDelay: "150ms" }}>
                <blockquote className="text-xl md:text-2xl font-medium text-foreground mb-6 italic leading-relaxed">
                  "Working with TechFlow was a game-changer. They delivered our AI-powered platform ahead of schedule and 
                  helped us achieve product-market fit faster than we thought possible."
                </blockquote>
                <div>
                  <p className="font-semibold text-foreground">Michael Chen</p>
                  <p className="text-muted-foreground">CEO, Healthcare Innovation Lab</p>
                </div>
              </Card>
            </div>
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
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Ready to Start Your Project?</h2>
          <p className="text-xl md:text-2xl mb-10 text-white/90 max-w-3xl mx-auto leading-relaxed">
            Let's discuss how we can help transform your business with cutting-edge technology. 
            Schedule a free consultation with our solution architects and get a detailed project roadmap.
          </p>
          <Link to="/contact">
            <Button size="lg" variant="premium">
              Get in Touch <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
