import { Code, Smartphone, Cloud, Brain, Palette, TrendingUp, Zap, Shield, Database } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import { Card, CardContent } from "@/components/ui/card";

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "Full-stack solutions tailored to your unique business needs. We build scalable, maintainable applications using modern technologies like React, Node.js, Python, and more.",
    },
    {
      icon: Smartphone,
      title: "Web & Mobile Applications",
      description: "Cross-platform mobile apps and responsive web applications that deliver exceptional user experiences across all devices.",
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      description: "Cloud infrastructure setup, CI/CD pipelines, and automated deployment solutions on AWS, Azure, and Google Cloud Platform.",
    },
    {
      icon: Brain,
      title: "AI & Machine Learning",
      description: "Predictive analytics, automation, and intelligent systems powered by cutting-edge machine learning algorithms and AI technologies.",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "User research, interface design, and prototyping that creates intuitive and engaging digital experiences.",
    },
    {
      icon: TrendingUp,
      title: "Consulting & Digital Transformation",
      description: "Strategic technology consulting to modernize legacy systems and drive digital transformation initiatives.",
    },
    {
      icon: Zap,
      title: "Performance Optimization",
      description: "Application performance tuning, database optimization, and scalability improvements for high-traffic systems.",
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "Security audits, penetration testing, and compliance implementation for HIPAA, GDPR, and other regulations.",
    },
    {
      icon: Database,
      title: "Data Engineering",
      description: "Big data solutions, ETL pipelines, and data warehouse implementations for actionable business insights.",
    },
  ];

  const technologies = {
    "Frontend": ["React", "Vue.js", "Angular", "Next.js", "TypeScript"],
    "Backend": ["Node.js", "Python", "Java", "Go", ".NET"],
    "Mobile": ["React Native", "Flutter", "iOS", "Android"],
    "Cloud": ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes"],
    "Database": ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"],
    "AI/ML": ["TensorFlow", "PyTorch", "Scikit-learn", "OpenAI"],
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            Our Services
          </h1>
          <p className="text-xl md:text-2xl text-primary-foreground/90 max-w-3xl mx-auto animate-fade-in-up">
            Comprehensive technology solutions to drive your business forward
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={service.title} className="animate-fade-in-up" style={{ animationDelay: `${index * 100}ms` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Technologies We Work With</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Leveraging the latest and most reliable technologies to build robust solutions
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(technologies).map(([category, techs]) => (
              <Card key={category} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-foreground">{category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {techs.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium"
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

      {/* Process Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Our Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A proven methodology that delivers results
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "Understanding your needs and goals" },
              { step: "02", title: "Design", desc: "Creating user-centric solutions" },
              { step: "03", title: "Development", desc: "Building with best practices" },
              { step: "04", title: "Deployment", desc: "Launching and supporting" },
            ].map((phase, index) => (
              <div key={phase.step} className="text-center animate-fade-in-up" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="text-5xl font-bold text-accent mb-4">{phase.step}</div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{phase.title}</h3>
                <p className="text-muted-foreground">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
