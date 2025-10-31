import { Code, Smartphone, Cloud, Brain, Palette, TrendingUp, Zap, Shield, Database, Workflow, CheckCircle, ArrowRight } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "Full-stack solutions tailored to your unique business needs. We build scalable, maintainable applications using modern technologies like React, Node.js, Python, and more.",
      slug: "custom-software-development"
    },
    {
      icon: Smartphone,
      title: "Web & Mobile Applications",
      description: "Cross-platform mobile apps and responsive web applications that deliver exceptional user experiences across all devices.",
      slug: "web-mobile-applications"
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      description: "Cloud infrastructure setup, CI/CD pipelines, and automated deployment solutions on AWS, Azure, and Google Cloud Platform.",
      slug: "cloud-devops"
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      description: "Predictive analytics, automation, and intelligent systems powered by cutting-edge machine learning algorithms and AI technologies.",
      slug: "ai-machine-learning"
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "User research, interface design, and prototyping that creates intuitive and engaging digital experiences.",
      slug: "ui-ux-design"
    },
    {
      icon: TrendingUp,
      title: "Consulting & Digital Transformation",
      description: "Strategic technology consulting to modernize legacy systems and drive digital transformation initiatives.",
      slug: "consulting-digital-transformation"
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Application performance tuning, database optimization, and scalability improvements for high-traffic systems.",
      slug: "performance-optimization"
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Security audits, penetration testing, and compliance implementation for HIPAA, GDPR, and other regulations.",
      slug: "security-compliance"
    },
    {
      icon: Database,
      title: "Data Engineering",
      description: "Big data solutions, ETL pipelines, and data warehouse implementations for actionable business insights.",
      slug: "data-engineering"
    },
  ];

  const technologies = {
    "Frontend": ["React", "Vue.js", "Angular", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "Material-UI"],
    "Backend": ["Node.js", "Python", "Java", "Go", ".NET", "Ruby on Rails", "Express.js", "Django"],
    "Mobile": ["React Native", "Flutter", "iOS (Swift)", "Android (Kotlin)", "Xamarin"],
    "Cloud": ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform", "Jenkins", "CircleCI"],
    "Database": ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch", "MySQL", "DynamoDB", "Cassandra"],
    "AI/ML": ["TensorFlow", "PyTorch", "Scikit-learn", "OpenAI", "Hugging Face", "Keras", "MLflow"],
  };

  const processSteps = [
    { 
      step: "01", 
      title: "Discovery & Requirements", 
      desc: "We dive deep into your business goals, challenges, and vision. Through stakeholder interviews, competitive analysis, and technical assessments, we create a comprehensive project roadmap that aligns technology with your strategic objectives.",
      icon: Workflow
    },
    { 
      step: "02", 
      title: "Design & Architecture", 
      desc: "Our design team creates user-centric interfaces while our architects plan scalable system designs. We develop prototypes, wireframes, and technical specifications that ensure a seamless development process and exceptional user experience.",
      icon: Palette
    },
    { 
      step: "03", 
      title: "Development & Testing", 
      desc: "Using agile methodologies, we build your solution iteratively with continuous testing and quality assurance. Our developers follow best practices including test-driven development, code reviews, and automated testing to ensure robust, maintainable code.",
      icon: Code
    },
    { 
      step: "04", 
      title: "Deployment & Support", 
      desc: "We handle seamless deployment to production environments with zero downtime strategies. Post-launch, we provide comprehensive support, monitoring, and maintenance to ensure your application performs optimally and evolves with your business needs.",
      icon: Zap
    },
  ];

  const whyChooseUs = [
    {
      title: "Proven Track Record",
      description: "Over 500+ successful projects delivered across diverse industries including fintech, healthcare, e-commerce, and enterprise software. Our portfolio speaks to our ability to handle complex technical challenges.",
    },
    {
      title: "Expert Team",
      description: "Our team includes certified architects, senior engineers with 10+ years of experience, UX specialists, and DevOps experts. We invest heavily in continuous learning to stay ahead of technology trends.",
    },
    {
      title: "Agile Methodology",
      description: "We follow agile best practices with 2-week sprints, daily standups, and continuous client collaboration. You'll have full visibility into progress through project management tools and regular demos.",
    },
    {
      title: "End-to-End Services",
      description: "From initial concept to post-launch support, we handle every aspect of software development. Our comprehensive approach ensures consistency, quality, and alignment with your business goals.",
    },
    {
      title: "Scalable Solutions",
      description: "We architect systems designed to grow with your business. Whether you're serving 100 users or 10 million, our solutions are built for performance, reliability, and seamless scalability.",
    },
    {
      title: "Security First",
      description: "Security is embedded in every layer of our development process. We follow OWASP guidelines, conduct regular security audits, and implement industry-standard encryption and authentication protocols.",
    },
  ];

  const industryExpertise = [
    {
      name: "Financial Services",
      description: "Trading platforms, payment gateways, risk management systems, and regulatory compliance solutions for banks, fintech startups, and investment firms.",
    },
    {
      name: "Healthcare",
      description: "HIPAA-compliant patient portals, telemedicine platforms, EHR integrations, and medical data analytics solutions that improve patient care and operational efficiency.",
    },
    {
      name: "E-Commerce & Retail",
      description: "Omnichannel platforms, inventory management systems, personalized recommendation engines, and seamless checkout experiences that drive conversion and customer loyalty.",
    },
    {
      name: "Enterprise & SaaS",
      description: "Business intelligence tools, CRM systems, workflow automation, and multi-tenant SaaS applications that streamline operations and enhance productivity.",
    },
    {
      name: "Education & EdTech",
      description: "Learning management systems, virtual classrooms, student engagement platforms, and educational content delivery solutions that transform digital learning experiences.",
    },
    {
      name: "Logistics & Supply Chain",
      description: "Fleet management systems, route optimization, warehouse automation, and real-time tracking solutions that improve efficiency and reduce costs.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/98 via-primary/95 to-accent/25">
          {/* Tech grid overlay */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: `linear-gradient(hsl(195 100% 50% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(195 100% 50% / 0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
        <div className="relative container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in text-white">
            Comprehensive Technology Solutions
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto mb-8 animate-fade-in-up">
            We deliver enterprise-grade software solutions that drive innovation, efficiency, and growth. 
            From concept to deployment, we're your trusted technology partner.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up">
            <Link to="/contact">
              <Button size="lg" className="border-2 border-white/90 bg-transparent text-white hover:bg-white hover:text-primary shadow-sm hover:shadow-md backdrop-blur-sm">
                Schedule a Consultation
              </Button>
            </Link>
            <Link to="/work">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-md hover:shadow-lg font-bold">
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">Our Core Services</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Specialized expertise across the full software development lifecycle. We combine technical excellence 
              with business acumen to deliver solutions that make a measurable impact.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {services.map((service, index) => (
              <div key={service.title} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">Why Partner With TechFlow</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              We're not just developers—we're strategic partners invested in your success. 
              Here's what sets us apart in a crowded marketplace.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <Card key={item.title} className="hover:shadow-lg transition-all duration-300 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-3 mb-3">
                    <CheckCircle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <h3 className="text-xl font-semibold text-foreground">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">Technologies We Master</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              We stay at the forefront of technology, leveraging the latest and most reliable tools 
              to build robust, future-proof solutions. Our stack is chosen for performance, scalability, and maintainability.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(technologies).map(([category, techs]) => (
              <Card key={category} className="hover:shadow-lg transition-shadow border-border hover:border-accent">
                <CardContent className="p-6">
                  <h3 className="text-2xl font-semibold mb-4 text-foreground">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {techs.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 bg-accent/10 text-accent rounded-full text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industry Expertise */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">Industry Expertise</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              Deep domain knowledge across multiple industries enables us to understand your unique challenges 
              and deliver solutions that address real business problems.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {industryExpertise.map((industry, index) => (
              <Card key={industry.name} className="hover:shadow-lg transition-all duration-300 animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{industry.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">{industry.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">Our Proven Development Process</h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
              A battle-tested methodology refined over hundreds of projects. We combine agile flexibility 
              with structured planning to deliver on time, on budget, and beyond expectations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((phase, index) => (
              <div key={phase.step} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="mb-6 flex justify-center">
                  <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center">
                    <phase.icon className="w-10 h-10 text-accent" />
                  </div>
                </div>
                <div className="text-5xl font-bold text-accent mb-4">{phase.step}</div>
                <h3 className="text-xl font-semibold mb-3 text-foreground">{phase.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{phase.desc}</p>
              </div>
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
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Ready to Transform Your Business?</h2>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto leading-relaxed">
            Let's discuss your project and explore how our expertise can accelerate your digital transformation. 
            Schedule a free consultation with our solution architects today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact">
              <Button size="lg" className="border-2 border-white/90 bg-transparent text-white hover:bg-white hover:text-primary shadow-sm hover:shadow-md backdrop-blur-sm">
                Start Your Project <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link to="/work">
              <Button size="lg" className="bg-white text-primary hover:bg-white/90 shadow-md hover:shadow-lg font-bold">
                View Case Studies
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
